import { Component, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PageSeoService } from '../../../../core/seo/page-seo.service';
import { firstValueFrom } from 'rxjs';
import { PublicHeaderComponent } from '../../../../shared/ui/public-header/public-header';
import { ApiService } from '../../data/projects.service';
import { FALLBACK_PROJECTS } from '../../data/project-catalog';
import { WorkMedia, workMedia } from '../../data/work-media';
import { Project } from '../../models/project.model';
import { MermaidDiagramComponent } from '../../components/mermaid-diagram';

/** Everything the template needs, worked out once per project. */
export type CaseStudyView = {
  name: string;
  tagline: string;
  eyebrow: string;
  status: { label: string; live: boolean } | null;
  liveUrl: string;
  liveHost: string;
  sourceUrl: string;
  hero: string;
  screens: string[];
  problem: string[];
  built: string[];
  result: string;
  facts: { label: string; value: string }[];
};

export function splitTitle(title: string): { name: string; tagline: string } {
  const [name, ...rest] = String(title || '').split(' — ');
  return { name: name.trim(), tagline: rest.join(' — ').trim() };
}

export function buildCaseStudy(project: Project, media: WorkMedia): CaseStudyView {
  const { name, tagline } = splitTitle(project.title);
  const eyebrow = project.client ? `Built for ${project.client}` : project.product ? 'My product' : 'Project';

  const phase = project.status?.phase;
  const status = phase
    ? phase === 'Production'
      ? { label: project.status?.since ? `Live since ${project.status.since}` : 'Live', live: true }
      : { label: phase === 'Development' ? 'In progress' : 'Archived', live: false }
    : null;

  const liveUrl = /^https:\/\//i.test(project.link || '') ? String(project.link) : '';
  let liveHost = '';
  if (liveUrl) {
    try {
      liveHost = new URL(liveUrl).host.replace(/^www\./, '');
    } catch {
      liveHost = '';
    }
  }

  const gallery = media.gallery.length ? media.gallery : media.image ? [media.image] : [];
  const hero = gallery[0] || '';

  const paragraphs = String(project.fullDescription || '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  const cs = project.caseStudy;
  const problem = cs?.challenge ? [cs.challenge] : paragraphs;
  const built = cs?.built?.length ? cs.built : project.features || [];
  const result = cs?.outcome || '';

  const facts: { label: string; value: string }[] = [];
  facts.push({ label: project.client ? 'Client' : 'Type', value: project.client || (project.product ? 'My own product' : 'Project') });
  if (project.deployment?.type) facts.push({ label: 'What it is', value: project.deployment.type });
  if (project.tags?.length) facts.push({ label: 'Core stack', value: project.tags.slice(0, 3).join(', ') });
  if (status) facts.push({ label: 'Status', value: status.label });

  return {
    name,
    tagline,
    eyebrow,
    status,
    liveUrl,
    liveHost,
    sourceUrl: project.repo || project.frontendRepo || project.backendRepo || '',
    hero,
    screens: gallery.slice(1),
    problem,
    built,
    result,
    facts,
  };
}

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, PublicHeaderComponent, MermaidDiagramComponent],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(ApiService);
  private seo = inject(PageSeoService);
  project = signal<Project | null>(null);
  view = signal<CaseStudyView | null>(null);
  loading = signal(true);
  media: WorkMedia = { gallery: [], mermaid: '', steps: [], reading: [] };
  readonly year = new Date().getFullYear();

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      await this.router.navigateByUrl('/404');
      return;
    }
    const fallback = FALLBACK_PROJECTS.find((row) => row._id === id) || null;
    if (fallback) {
      this.setProject(fallback);
      this.loading.set(false);
    }
    // Prerendering uses the bundled catalog; the browser refreshes it from the API.
    if (typeof window === 'undefined') return;
    try {
      this.setProject(await firstValueFrom(this.api.getProjectById(id)));
    } catch {
      if (!this.project()) {
        await this.router.navigateByUrl('/404');
        return;
      }
    }
    this.loading.set(false);
  }

  // Safari can keep a removed <video> playing until it is garbage collected,
  // so stop and unload it explicitly when leaving the page.
  ngOnDestroy() {
    if (typeof window === 'undefined') return;
    this.host.nativeElement.querySelectorAll('video').forEach((video) => {
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach((source) => source.remove());
      video.load();
    });
  }

  private setProject(row: Project) {
    this.media = workMedia(row);
    this.view.set(buildCaseStudy(row, this.media));
    this.project.set(row);
    const { name, tagline } = splitTitle(row.title);
    const caseStudy = `${row.shortDescription} Case study by Pratyush Mishra.`;
    this.seo.set(
      `${name}${tagline ? ': ' + tagline : ''} | Case study`,
      caseStudy.length <= 160 ? caseStudy : row.shortDescription,
    );
  }
}
