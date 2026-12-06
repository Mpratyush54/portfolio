import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AboutComponent } from './about';

describe('About page', () => {
  it('is organised around client value, then credentials, tools and a quote CTA', () => {
    TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const headings = [...el.querySelectorAll('main h2')].map((h) => h.textContent!.trim());
    expect(headings).toEqual([
      'What I build',
      'How a project works',
      'A bit about me',
      'Tools I use',
      'Have something you need built?',
    ]);
    const offers = [...el.querySelectorAll('.offer h3')].map((h) => h.textContent!.trim());
    expect(offers).toEqual(['Web apps', 'Internal tools', 'SaaS products', 'Hosting and running them']);
    const steps = [...el.querySelectorAll('.step h3')].map((h) => h.textContent!.trim());
    expect(steps).toEqual(['Scope', 'Fixed quote', 'Weekly updates', 'Handover']);
    expect(el.textContent).toContain('Azure AI Fundamentals');
    expect(el.textContent).toContain('2nd runner-up');
    const ctas = [...el.querySelectorAll<HTMLAnchorElement>('main .btn-primary')];
    expect(ctas.length).toBe(2);
    for (const cta of ctas) {
      expect(cta.textContent!.trim()).toBe('Get a free quote');
      expect(cta.getAttribute('href')).toBe('/contact');
    }
  });
});
