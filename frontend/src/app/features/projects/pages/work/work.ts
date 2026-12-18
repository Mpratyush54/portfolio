import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageSeoService } from '../../../../core/seo/page-seo.service';
import { firstValueFrom } from 'rxjs';
import { PublicHeaderComponent, QUOTE_CTA } from '../../../../shared/ui/public-header/public-header';
import { SiteFooterComponent } from '../../../../shared/ui/site-footer/site-footer';
import { ApiService } from '../../data/projects.service';
import { FALLBACK_PROJECTS, workGroup, workKindLabel } from '../../data/project-catalog';
import { workMedia } from '../../data/work-media';
import { Project } from '../../models/project.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, PublicHeaderComponent, SiteFooterComponent],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent implements OnInit {
  private api = inject(ApiService);
  private seo = inject(PageSeoService);
  projects = signal<Project[]>([]);
  error = signal(false);
  loading = signal(true);
  readonly cta = QUOTE_CTA;
  /** The two strongest client builds lead; the rest sit under "More work". */
  get featured(): Project[] {
    return this.projects()
      .filter((p) => workGroup(p) === 'client' && this.thumb(p))
      .slice(0, 2);
  }

  get products(): Project[] {
    return this.projects().filter((p) => workGroup(p) === 'product');
  }

  get rest(): Project[] {
    const shown = new Set([...this.featured, ...this.products]);
    return this.projects().filter((p) => !shown.has(p));
  }

  clientCount(): number {
    return this.projects().filter((p) => workGroup(p) === 'client').length;
  }

  liveCount(): number {
    return this.projects().filter((p) => this.isLive(p)).length;
  }

  isLive(project: Project): boolean {
    return project.status?.phase === 'Production';
  }

  statusLabel(project: Project): string {
    const phase = project.status?.phase;
    if (phase === 'Production') return 'Live';
    if (phase === 'Archived') return 'Archived';
    return 'In progress';
  }

  /** "ClassStream — Live Education Platform" -> name "ClassStream", tagline "Live Education Platform". */
  name(project: Project): string {
    return project.title.split(/\s+[—–-]\s+/)[0];
  }

  tagline(project: Project): string {
    const parts = project.title.split(/\s+[—–-]\s+/);
    return parts.length > 1 ? parts.slice(1).join(' — ') : '';
  }

  liveUrl(project: Project): string | undefined {
    const url = project.link || project.deployment?.url;
    return url && /^https:\/\//.test(url) ? url : undefined;
  }

  liveHost(project: Project): string {
    const url = this.liveUrl(project);
    return url ? new URL(url).hostname.replace(/^www\./, '') : '';
  }

  kindLabel = workKindLabel;

  thumb(project: Project): string | undefined {
    return workMedia(project).image;
  }

  async ngOnInit() {
    this.seo.set(
      'Work | Pratyush Mishra',
      'Client websites, business systems and products built and run by Pratyush Mishra. See live work, then get a free written quote for your project.',
    );
    await this.load();
  }

  async load() {
    this.error.set(false);
    this.loading.set(true);
    // Prerendering uses the bundled catalog; the browser refreshes it from the API.
    if (typeof window === 'undefined') {
      this.projects.set(FALLBACK_PROJECTS);
      this.loading.set(false);
      return;
    }
    try {
      const rows = await firstValueFrom(this.api.getProjects());
      this.projects.set(rows.length ? rows : FALLBACK_PROJECTS);
    } catch {
      this.projects.set(FALLBACK_PROJECTS);
      this.error.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
