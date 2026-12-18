import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../../core/seo/page-seo.service';
import { ContactFormComponent } from '../contact-form/contact-form';
import { PublicHeaderComponent } from '../../../shared/ui/public-header/public-header';
import { SiteFooterComponent } from '../../../shared/ui/site-footer/site-footer';
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, ContactFormComponent, PublicHeaderComponent, SiteFooterComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  constructor() {
    inject(PageSeoService).set(
      'Get a free quote | Pratyush Mishra',
      'Tell Pratyush Mishra what you need built and get a free written quote by email. Web apps, internal tools and SaaS products for businesses.',
    );
  }
}
