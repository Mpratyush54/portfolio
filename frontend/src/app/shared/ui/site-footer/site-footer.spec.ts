import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteFooterComponent } from './site-footer';

describe('Site footer', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [SiteFooterComponent],
      providers: [provideRouter([])],
    }),
  );
  it('leads with a client summary and the free-quote CTA', () => {
    const fixture = TestBed.createComponent(SiteFooterComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.footer-pitch p')!.textContent).toContain('for businesses');
    const cta = el.querySelector<HTMLAnchorElement>('.footer-cta')!;
    expect(cta.textContent!.trim()).toBe('Get a free quote');
    expect(cta.getAttribute('href')).toBe('/contact');
    expect(el.querySelector('a[href="/privacy"]')).not.toBeNull();
  });
  it('can hide the CTA where the page already ends on one', () => {
    const fixture = TestBed.createComponent(SiteFooterComponent);
    fixture.componentRef.setInput('showCta', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.footer-cta')).toBeNull();
  });
});
