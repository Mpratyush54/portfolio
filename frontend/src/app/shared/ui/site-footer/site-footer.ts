import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QUOTE_CTA } from '../public-header/public-header';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  template: `<footer class="site-footer">
    <div class="footer-pitch">
      <strong>Pratyush Mishra</strong>
      <p>{{ summary }}</p>
      @if (showCta) {
        <a routerLink="/contact" class="footer-cta">{{ cta }}</a>
      }
    </div>
    <div class="footer-links">
      <nav aria-label="Site">
        <a routerLink="/work">Work</a><a routerLink="/about">About</a
        ><a routerLink="/contact">Contact</a>
      </nav>
      <nav aria-label="Business information">
        <a routerLink="/terms">Service terms</a><a routerLink="/privacy">Privacy</a
        ><a routerLink="/refunds">Cancellation &amp; refunds</a
        ><a routerLink="/delivery">Service delivery</a>
      </nav>
      <a class="footer-mail" href="mailto:developer@pratyushes.dev">developer&#64;pratyushes.dev</a>
    </div>
  </footer>`,
  styleUrl: './site-footer.scss',
})
export class SiteFooterComponent {
  /** Hide the CTA where the page itself is the quote form. */
  @Input() showCta = true;
  readonly cta = QUOTE_CTA;
  readonly summary =
    'I build, host and look after web apps, internal tools and SaaS products for businesses — from first brief to handover.';
}
