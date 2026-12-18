import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../../core/seo/page-seo.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFoundComponent {
  constructor() {
    inject(PageSeoService).set(
      'Page not found | Pratyush Mishra',
      'This page does not exist on pratyushes.dev. See Pratyush Mishra\'s work, read about him or get a free quote for your project.',
    );
  }
}
