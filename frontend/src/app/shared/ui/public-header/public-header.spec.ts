import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PublicHeaderComponent } from './public-header';

describe('Public header', () => {
  it('shows client-facing positioning and a free-quote CTA to /contact on desktop and mobile', () => {
    TestBed.configureTestingModule({
      imports: [PublicHeaderComponent],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(PublicHeaderComponent);
    fixture.componentInstance.context = 'work · projects';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const text = el.textContent!.toLowerCase();
    expect(el.querySelector('.hud-sub')!.textContent).toContain(
      'Web apps and platforms for businesses',
    );
    expect(text).not.toContain('team lead');
    expect(text).not.toContain('work · projects');
    expect(text).not.toContain('book a call');
    for (const selector of ['.quote-cta', '.mobile-quote']) {
      const cta = el.querySelector<HTMLAnchorElement>(selector)!;
      expect(cta.textContent!.trim()).toBe('Get a free quote');
      expect(cta.getAttribute('href')).toBe('/contact');
    }
  });
});
