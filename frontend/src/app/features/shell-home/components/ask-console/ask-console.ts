import {
  Component, ElementRef, ViewChild, HostListener, OnDestroy, DestroyRef,
  inject, effect, signal, computed,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AskService } from '../../../../core/shell/ask.service';
import { BudEventsService } from '../../../../core/shell/bud-events.service';
import { SfxService } from '../../../../core/sfx/sfx.service';
import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { contactFormSchema, looksLikeEmail } from '../../../../core/schemas';
import { ContactService } from '../../../contact/data/contact.service';
import { DialogFocusDirective } from '../../../../shared/ui/dialog-focus.directive';

/** Lead-capture chat steps, asked one at a time. */
export type ChatStep = 'need' | 'desc' | 'timeline' | 'name' | 'email' | 'phone' | 'review' | 'sending' | 'done' | 'failed';
type FieldStep = 'need' | 'desc' | 'timeline' | 'name' | 'email' | 'phone';

export type ChatMsg = {
  from: 'bud' | 'you';
  text: string;
  /** Special Bud bubbles rendered from structured data instead of plain text. */
  variant?: 'summary' | 'error';
};

export type Lead = { need: string; desc: string; timeline: string; name: string; email: string; phone: string };

export const CONTACT_EMAIL = 'developer@pratyushes.dev';

const GREETING = "Hi, I'm Bud. Tell me a bit about your project and Pratyush will send you a free written quote.";

const QUESTIONS: Record<FieldStep, string> = {
  need: 'What do you need?',
  desc: 'In a few words, what should it do? Who will use it?',
  timeline: 'When would you like it ready?',
  name: "What's your name?",
  email: 'And your email? The quote goes there.',
  phone: 'A phone number, if you prefer a call or WhatsApp. This is optional.',
};

const QUICK: Partial<Record<FieldStep, string[]>> = {
  need: ['Website', 'Web app or portal', 'Internal tool', 'Something else'],
  timeline: ['ASAP', '1–3 months', 'Just exploring'],
  phone: ['Skip'],
};

const PLACEHOLDER: Record<FieldStep, string> = {
  need: 'Pick one or type your own…',
  desc: 'e.g. a booking site for my clinic…',
  timeline: 'Pick one or type a date…',
  name: 'Your name',
  email: 'you@company.com',
  phone: 'Phone (optional)',
};

const FIELD_LABEL: Record<FieldStep, string> = {
  need: 'Project type',
  desc: 'Description',
  timeline: 'Timeline',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
};

/** Honest one-bubble answers for the home-page suggestion chips. */
const SEED_ANSWERS: Record<string, { q: string; a: string }> = {
  cost: {
    q: 'What would my project cost?',
    a: 'It depends on what you need, so every project gets its own written quote based on your brief. Asking is free and commits you to nothing.',
  },
  start: {
    q: 'How fast can you start?',
    a: 'Pratyush tells you when he can start, and how long the build will take, in your written quote. Asking is free.',
  },
  built: {
    q: 'What have you built for businesses?',
    a: 'OvieraCore (HR, attendance, payroll and invoices for small businesses) and Pure Path Lab (online reports and booking for a pathology lab), plus his own products. See them all on the Work page.',
  },
};

const DESC_MAX = 4000;
const STEP_ORDER: FieldStep[] = ['need', 'desc', 'timeline', 'name', 'email', 'phone'];

@Component({
  selector: 'app-ask-console',
  standalone: true,
  imports: [RouterLink, DialogFocusDirective],
  templateUrl: './ask-console.html',
  styleUrl: './ask-console.scss',
})
export class AskConsoleComponent implements OnDestroy {
  @ViewChild('inputEl') inputRef?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;
  @ViewChild('bodyEl') bodyRef?: ElementRef<HTMLDivElement>;

  private ask = inject(AskService);
  private bud = inject(BudEventsService);
  private sfx = inject(SfxService);
  private contacts = inject(ContactService);
  private analytics = inject(AnalyticsService);
  private destroyRef = inject(DestroyRef);

  readonly email = CONTACT_EMAIL;
  readonly fieldLabel = FIELD_LABEL;
  readonly editable = STEP_ORDER;

  messages = signal<ChatMsg[]>([]);
  step = signal<ChatStep>('need');
  lead = signal<Lead>({ need: '', desc: '', timeline: '', name: '', email: '', phone: '' });
  /** Shows the "which detail?" picker after Edit. */
  editing = signal(false);
  /** Set while re-asking one field from the summary, so we return to review after. */
  private returnToReview = false;
  input = '';
  hint = signal('');
  private focusTimer: ReturnType<typeof setTimeout> | null = null;

  readonly quickReplies = computed(() => {
    const s = this.step();
    return s in QUICK ? QUICK[s as FieldStep] ?? [] : [];
  });
  readonly asking = computed(() => STEP_ORDER.includes(this.step() as FieldStep));
  readonly placeholder = computed(() => this.asking() ? PLACEHOLDER[this.step() as FieldStep] : '');
  readonly inputLabel = computed(() => this.asking() ? FIELD_LABEL[this.step() as FieldStep] : '');
  readonly multiline = computed(() => this.step() === 'desc');

  constructor() {
    effect(() => {
      if (!this.ask.open()) return;
      const seed = this.ask.consumeSeed();
      if (this.messages().length === 0) this.start(seed);
      else if (seed) this.answerSeed(seed, true);
      this.focusInput(80);
    });
  }

  ngOnDestroy(): void {
    if (this.focusTimer) clearTimeout(this.focusTimer);
  }

  get isOpen(): boolean {
    return this.ask.open();
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    const el = e.target as HTMLElement | null;
    const tag = el?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || el?.isContentEditable;
    if (e.key === 'l' && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !typing) {
      e.preventDefault();
      this.ask.toggle();
      return;
    }
    if (this.isOpen && e.key === 'Escape') {
      e.preventDefault();
      this.close();
    }
  }

  close(): void {
    this.ask.close();
  }

  /** Enter sends; Shift+Enter adds a line in the description box. */
  onEnter(e: Event): void {
    if ((e as KeyboardEvent).shiftKey && this.multiline()) return;
    e.preventDefault();
    this.submit();
  }

  submit(): void {
    if (!this.asking()) return;
    const raw = this.input.trim();
    if (!raw && this.step() !== 'phone') {
      this.hint.set(this.step() === 'desc' ? 'A sentence or two is enough.' : 'Please type an answer or pick an option.');
      return;
    }
    this.answer(raw);
  }

  pick(option: string): void {
    if (!this.asking()) return;
    if (this.step() === 'need' && option === 'Something else') {
      this.input = '';
      this.hint.set('Type what you need below.');
      this.focusInput(0);
      return;
    }
    this.answer(option === 'Skip' ? '' : option);
  }

  /** Validate and store the answer for the current step, then move on. */
  answer(value: string): void {
    const step = this.step() as FieldStep;
    const v = value.trim();
    const error = this.validate(step, v);
    if (error) {
      this.hint.set(error);
      return;
    }
    this.hint.set('');
    this.input = '';
    this.sfx.play('click');
    const stored = step === 'email' ? v.toLowerCase() : step === 'desc' ? v.slice(0, DESC_MAX) : v;
    this.lead.update(l => ({ ...l, [step]: stored }));
    this.push('you', step === 'phone' && !v ? 'Skip' : v);

    if (this.returnToReview) {
      this.returnToReview = false;
      this.showSummary();
      return;
    }
    const next = STEP_ORDER[STEP_ORDER.indexOf(step) + 1];
    if (next) this.askStep(next);
    else this.showSummary();
  }

  private validate(step: FieldStep, v: string): string {
    switch (step) {
      case 'desc':
        return v.length < 3 ? 'A sentence or two is enough.' : '';
      case 'name':
        return contactFormSchema.shape.name.safeParse(v).success ? '' : 'Please enter your name.';
      case 'email':
        return looksLikeEmail(v.toLowerCase()) ? '' : 'That email does not look right. Please check it.';
      case 'phone':
        return contactFormSchema.shape.phone.safeParse(v).success ? '' : 'Check the number, or press Skip.';
      default:
        return v ? '' : 'Please type an answer or pick an option.';
    }
  }

  startEdit(): void {
    this.editing.set(true);
    setTimeout(() => this.bodyRef?.nativeElement?.closest('.ask-modal')?.querySelector<HTMLElement>('.ask-quick .quick')?.focus(), 30);
  }

  editField(field: FieldStep): void {
    this.editing.set(false);
    this.returnToReview = true;
    this.push('you', `Change ${FIELD_LABEL[field].toLowerCase()}`);
    this.askStep(field);
    this.input = field === 'need' && !QUICK.need?.includes(this.lead().need) ? this.lead().need : this.lead()[field];
  }

  send(): void {
    const s = this.step();
    if (s !== 'review' && s !== 'failed') return;
    const l = this.lead();
    const payload = {
      intent: 'freelance' as const,
      name: l.name,
      email: l.email,
      phone: l.phone,
      message: this.composeMessage(l),
      website: '',
    };
    this.editing.set(false);
    this.step.set('sending');
    this.scroll();
    this.contacts.submit(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: res => res?.success === false ? this.fail() : this.succeed(),
        error: (_: HttpErrorResponse) => this.fail(),
      });
  }

  restart(): void {
    this.messages.set([]);
    this.lead.set({ need: '', desc: '', timeline: '', name: '', email: '', phone: '' });
    this.returnToReview = false;
    this.editing.set(false);
    this.start(null);
    this.focusInput(0);
  }

  composeMessage(l: Lead): string {
    return [
      `Project type: ${l.need}`,
      `Timeline: ${l.timeline}`,
      '',
      l.desc,
      '',
      '(Sent from the Ask Bud chat on the home page)',
    ].join('\n');
  }

  private succeed(): void {
    this.step.set('done');
    this.push('bud', `Thanks, ${this.lead().name}. Pratyush will read your brief and reply by email with your written quote.`);
    this.bud.celebrate();
    void this.analytics.track('contact_submitted');
    this.focusInput(30);
  }

  private fail(): void {
    this.step.set('failed');
    this.push('bud', '', 'error');
    this.focusInput(30);
  }

  private start(seed: string | null): void {
    this.step.set('need');
    this.push('bud', GREETING);
    if (seed) this.answerSeed(seed, false);
    this.askStep('need');
  }

  private answerSeed(seed: string, restateQuestion: boolean): void {
    const known = SEED_ANSWERS[seed];
    this.push('you', known?.q ?? seed);
    this.push('bud', known?.a ?? 'Good question. The best answer comes in your free written quote, based on your brief.');
    if (restateQuestion && this.asking()) this.push('bud', QUESTIONS[this.step() as FieldStep]);
  }

  private askStep(step: FieldStep): void {
    this.step.set(step);
    this.push('bud', QUESTIONS[step]);
    this.focusInput(0);
  }

  private showSummary(): void {
    this.step.set('review');
    this.push('bud', 'Here is what I will send to Pratyush:', 'summary');
    this.focusInput(30);
  }

  private push(from: ChatMsg['from'], text: string, variant?: ChatMsg['variant']): void {
    this.messages.update(m => [...m, { from, text, variant }]);
    this.scroll();
  }

  private focusInput(ms: number): void {
    if (this.focusTimer) clearTimeout(this.focusTimer);
    this.focusTimer = setTimeout(() => {
      const target: HTMLElement | null | undefined = this.inputRef?.nativeElement
        ?? this.bodyRef?.nativeElement?.closest('.ask-modal')?.querySelector<HTMLElement>('.act.primary:not([disabled])');
      target?.focus({ preventScroll: true });
    }, ms);
  }

  private scroll(): void {
    [30, 120].forEach(ms => setTimeout(() => {
      const el = this.bodyRef?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, ms));
  }
}
