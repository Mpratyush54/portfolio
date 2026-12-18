import { RenderMode, ServerRoute } from '@angular/ssr';
import { FALLBACK_PROJECTS } from './features/projects/data/project-catalog';

/**
 * Public pages are prerendered at build time so every URL ships its own title,
 * description, canonical and page text to crawlers that do not run JavaScript.
 * Private and interactive-only pages (admin, proposal, sample quotation) stay
 * client-rendered from index.csr.html. nginx serves 404/index.html with a 404
 * status for unknown paths.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'work', renderMode: RenderMode.Prerender },
  {
    path: 'work/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return FALLBACK_PROJECTS.filter((project) => project._id).map((project) => ({ id: String(project._id) }));
    },
  },
  { path: 'about', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  { path: 'book', renderMode: RenderMode.Prerender },
  { path: 'terms', renderMode: RenderMode.Prerender },
  { path: 'privacy', renderMode: RenderMode.Prerender },
  { path: 'refunds', renderMode: RenderMode.Prerender },
  { path: 'delivery', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
