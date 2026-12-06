import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrimaryNavigationComponent } from '../primary-navigation/primary-navigation';

/** Shared client-facing positioning and primary CTA wording, used by header, footer and pages. */
export const SITE_POSITIONING = 'Web apps and platforms for businesses';
export const QUOTE_CTA = 'Get a free quote';

@Component({
  selector: 'app-public-header',
  standalone: true,
  imports: [RouterLink, PrimaryNavigationComponent],
  template: `<header class="public-header">
      <div class="hud-left">
        <a routerLink="/" class="brand">pratyush mishra.</a>
        <p class="hud-sub">{{ positioning }}</p>
      </div>
      <div class="hud-right">
        <app-primary-navigation [active]="active" />
        <a
          class="quote-cta"
          routerLink="/contact"
          [attr.aria-current]="active === 'contact' ? 'page' : null"
          >{{ cta }}</a
        >
      </div>
      <a
        class="mobile-quote"
        routerLink="/contact"
        [attr.aria-current]="active === 'contact' ? 'page' : null"
        >{{ cta }}</a
      >
    </header>
    <app-primary-navigation variant="mobile" [active]="active" />`,
  styleUrl: './public-header.scss',
})
export class PublicHeaderComponent {
  @Input() active = '';
  /** Kept for template compatibility; no longer rendered (CV-style status line removed). */
  @Input() context = '';
  readonly positioning = SITE_POSITIONING;
  readonly cta = QUOTE_CTA;
}
