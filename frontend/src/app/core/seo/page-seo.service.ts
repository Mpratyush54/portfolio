import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/**
 * One place to set a page's title and description, plus the matching Open Graph
 * and Twitter tags. Runs during prerendering too, so each static HTML file ships
 * its own tags. Canonical, og:url and robots are kept in sync by App.updateSeo().
 */
@Injectable({ providedIn: 'root' })
export class PageSeoService {
  private title = inject(Title);
  private meta = inject(Meta);

  set(title: string, description: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }
}
