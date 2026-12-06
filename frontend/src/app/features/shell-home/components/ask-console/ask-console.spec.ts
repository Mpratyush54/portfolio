import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AskConsoleComponent } from './ask-console';
import { AskService } from '../../../../core/shell/ask.service';
import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { SfxService } from '../../../../core/sfx/sfx.service';
import { BudEventsService } from '../../../../core/shell/bud-events.service';

describe('Ask Bud lead-capture chat', () => {
  const track = vi.fn();

  beforeEach(() => {
    track.mockReset();
    TestBed.configureTestingModule({
      imports: [AskConsoleComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: AnalyticsService, useValue: { track } },
        { provide: SfxService, useValue: { play: () => {} } },
        { provide: BudEventsService, useValue: { celebrate: () => {} } },
      ],
    });
  });
  afterEach(() => TestBed.inject(HttpTestingController).verify());

  function open(seed?: string) {
    const fixture = TestBed.createComponent(AskConsoleComponent);
    const ask = TestBed.inject(AskService);
    ask.show(seed);
    fixture.detectChanges();
    TestBed.tick();
    fixture.detectChanges();
    return { fixture, c: fixture.componentInstance, http: TestBed.inject(HttpTestingController), ask };
  }

  function type(c: AskConsoleComponent, text: string) {
    c.input = text;
    c.submit();
  }

  function fillToSummary(c: AskConsoleComponent) {
    c.pick('Web app or portal');
    type(c, 'A client portal where my customers see invoices.');
    c.pick('1–3 months');
    type(c, 'Asha Client');
    type(c, ' ASHA@Example.com ');
    c.pick('Skip');
  }

  it('greets and asks the first question with quick replies', () => {
    const { fixture, c } = open();
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain("Hi, I'm Bud");
    expect(c.step()).toBe('need');
    expect(c.quickReplies()).toEqual(['Website', 'Web app or portal', 'Internal tool', 'Something else']);
    expect(text).not.toContain('help');
  });

  it('answers a chip question honestly, then starts the flow', () => {
    const { c } = open('cost');
    const msgs = c.messages();
    expect(msgs[1]).toMatchObject({ from: 'you', text: 'What would my project cost?' });
    expect(msgs[2].text).toContain('own written quote');
    expect(msgs[2].text).toContain('free');
    expect(msgs[3].text).toBe('What do you need?');
  });

  it('requires a description and a valid email', () => {
    const { c } = open();
    c.pick('Website');
    type(c, '');
    expect(c.step()).toBe('desc');
    expect(c.hint()).not.toBe('');
    type(c, 'Booking site for my clinic');
    c.pick('ASAP');
    type(c, 'Asha');
    type(c, 'not-an-email');
    expect(c.step()).toBe('email');
    expect(c.hint()).toContain('email');
    type(c, 'asha@example.com');
    expect(c.step()).toBe('phone');
  });

  it('sends the contact-form payload and shows a thank-you', () => {
    const { fixture, c, http } = open();
    fillToSummary(c);
    fixture.detectChanges();
    expect(c.step()).toBe('review');
    expect(fixture.nativeElement.querySelector('.bubble.summary').textContent).toContain('asha@example.com');

    c.send();
    c.send();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Sending');
    const req = http.expectOne(r => r.url.endsWith('/contact'));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      intent: 'freelance',
      name: 'Asha Client',
      email: 'asha@example.com',
      phone: '',
      message: [
        'Project type: Web app or portal',
        'Timeline: 1–3 months',
        '',
        'A client portal where my customers see invoices.',
        '',
        '(Sent from the Ask Bud chat on the home page)',
      ].join('\n'),
      website: '',
    });
    expect(track).not.toHaveBeenCalled();
    req.flush({ success: true });
    fixture.detectChanges();
    expect(c.step()).toBe('done');
    expect(c.messages().at(-1)!.text).toContain('Thanks, Asha Client. Pratyush will');
    expect(track).toHaveBeenCalledExactlyOnceWith('contact_submitted');
  });

  it('shows a friendly failure with the contact page and email, and allows retry', () => {
    const { fixture, c, http } = open();
    fillToSummary(c);
    c.send();
    http.expectOne(r => r.url.endsWith('/contact')).flush({ error: 'down' }, { status: 502, statusText: 'Bad Gateway' });
    fixture.detectChanges();
    expect(c.step()).toBe('failed');
    const err = fixture.nativeElement.querySelector('.bubble.error') as HTMLElement;
    expect(err.textContent).toContain('developer@pratyushes.dev');
    expect(err.querySelector('a[href="/contact"]')).not.toBeNull();
    c.send();
    http.expectOne(r => r.url.endsWith('/contact')).flush({ success: true });
    expect(c.step()).toBe('done');
  });

  it('edits one field from the summary and returns to review', () => {
    const { c } = open();
    fillToSummary(c);
    c.startEdit();
    c.editField('timeline');
    expect(c.step()).toBe('timeline');
    c.pick('ASAP');
    expect(c.step()).toBe('review');
    expect(c.lead().timeline).toBe('ASAP');
    expect(c.lead().name).toBe('Asha Client');
  });

  it('closes on Escape', () => {
    const { c, ask } = open();
    c.onKey(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(ask.open()).toBe(false);
  });
});
