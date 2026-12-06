import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { firstValueFrom } from 'rxjs';
import { PublicHeaderComponent } from '../../../../shared/ui/public-header/public-header';
import { ApiService } from '../../data/projects.service';
import { FALLBACK_PROJECTS, workGroup, workKindLabel } from '../../data/project-catalog';
import { workMedia } from '../../data/work-media';
import { Project } from '../../models/project.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, PublicHeaderComponent],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent implements OnInit {
  private api = inject(ApiService);
  private title = inject(Title);
  private meta = inject(Meta);
  projects = signal<Project[]>([]);
  error = signal(false);
  loading = signal(true);
  /** Client work with a screenshot leads: it is the proof a new client looks for. */
  get featured(): Project[] {
    return this.projects()
      .filter((p) => workGroup(p) === 'client' && this.thumb(p))
      .slice(0, 3);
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

  showProjects() {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }


  async ngOnInit() {
    this.title.setTitle('Work | Pratyush Mishra');
    this.meta.updateTag({
      name: 'description',
      content:
        'Client websites, business systems and products built and run by Pratyush Mishra. See live work, then request a written price for your project.',
    });
    await this.load();
  }

  async load() {
    this.error.set(false);
    this.loading.set(true);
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
