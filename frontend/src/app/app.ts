import { Component, inject, Renderer2, OnInit, effect, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { filter } from 'rxjs';
import { CustomCursorComponent } from './shared/ui/custom-cursor/custom-cursor';
import { ConsentBannerComponent } from './shared/ui/consent-banner/consent-banner';
import { SfxService } from './core/sfx/sfx.service';
import { ViewportService } from './core/viewport/viewport.service';
import { pathOnly } from './core/text';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CustomCursorComponent, ConsentBannerComponent],
  template: `
    @if (showCursor) {
      <app-custom-cursor></app-custom-cursor>
    }
    <main class="shell-main">
      <router-outlet></router-outlet>
    </main>
    <app-consent-banner></app-consent-banner>
  `,
  styles: [
    `
      .shell-main {
        min-height: 100vh;
      }
    `,
  ],
})
export class App implements OnInit {
  private viewport = inject(ViewportService);
  get simpleUi(): boolean {
    return this.viewport.compact();
  }
  private router = inject(Router);
  private renderer = inject(Renderer2);
  private sfx = inject(SfxService);
  private browser = isPlatformBrowser(inject(PLATFORM_ID));
  get showCursor(): boolean {
    return this.browser && !this.simpleUi && !this.viewport.coarse() && this.isShell(this.router.url);
  }

  ngOnInit(): void {
    this.renderer.addClass(this.doc.documentElement, 'dark-mode');
  }

  constructor() {
    effect(() => this.lockBody(this.isShell(this.router.url)));
    this.lockBody(this.isShell(this.router.url));
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.lockBody(this.isShell(e.urlAfterRedirects));
      this.updateSeo(e.urlAfterRedirects);
    });
  }

  private doc = inject(DOCUMENT);
  private meta = inject(Meta);

  /** Keep canonical/og:url on the current page and keep private pages out of search. */
  private updateSeo(url: string): void {
    const path = pathOnly(url);
    const href = 'https://pratyushes.dev' + (path === '/' ? '/' : path.replace(/\/$/, ''));
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = href;
    this.meta.updateTag({ property: 'og:url', content: href });
    const hidden = /^\/(admin|proposal|sample-quotation|404)(\/|$)/.test(path);
    this.meta.updateTag({
      name: 'robots',
      content: hidden ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    });
  }

  private isShell(url: string): boolean {
    const path = pathOnly(url);
    return (
      ['/', '/projects'].includes(path) ||
      path.startsWith('/projects/')
    );
  }

  private lockBody(shell: boolean): void {
    if (!this.browser) return;
    if (shell && !this.simpleUi) this.renderer.setStyle(this.doc.body, 'overflow', 'hidden');
    else this.renderer.removeStyle(this.doc.body, 'overflow');
  }
}
