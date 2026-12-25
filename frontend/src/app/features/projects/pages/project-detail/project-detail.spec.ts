import { FALLBACK_PROJECTS } from '../../data/project-catalog';
import { workMedia } from '../../data/work-media';
import { Project } from '../../models/project.model';
import { buildCaseStudy, splitTitle } from './project-detail';

describe('project detail case study', () => {
  const cairn = FALLBACK_PROJECTS.find((p) => p.title.startsWith('Cairn')) as Project;

  it('splits "Name — tagline" titles', () => {
    expect(splitTitle('Cairn — Run Your Apps')).toEqual({ name: 'Cairn', tagline: 'Run Your Apps' });
    expect(splitTitle('Solo')).toEqual({ name: 'Solo', tagline: '' });
  });

  it('builds the readable story from caseStudy', () => {
    const view = buildCaseStudy(cairn, workMedia(cairn));
    expect(view.name).toBe('Cairn');
    expect(view.eyebrow).toBe('My product');
    expect(view.liveUrl).toBe('https://cairnpaas.dev/');
    expect(view.liveHost).toBe('cairnpaas.dev');
    expect(view.problem).toEqual([cairn.caseStudy!.challenge]);
    expect(view.built).toEqual(cairn.caseStudy!.built);
    expect(view.result).toBe(cairn.caseStudy!.outcome);
    expect(view.hero).toBe('/images/work/cairn-live.jpg');
  });

  it('labels client work and falls back without a caseStudy', () => {
    const plain: Project = {
      title: 'Thing — does stuff',
      client: 'Acme',
      shortDescription: 'x',
      fullDescription: 'First.\n\nSecond.',
      features: ['A', 'B'],
      tags: [],
      category: 'Web',
      link: 'http://insecure.example',
    };
    const view = buildCaseStudy(plain, { gallery: [], mermaid: '', steps: [], reading: [] });
    expect(view.eyebrow).toBe('Built for Acme');
    expect(view.problem).toEqual(['First.', 'Second.']);
    expect(view.built).toEqual(['A', 'B']);
    expect(view.result).toBe('');
    expect(view.liveUrl).toBe('');
    expect(view.hero).toBe('');
  });

  it('keeps the old Platform video and images off Cairn', () => {
    const media = workMedia(cairn);
    expect(media.video).toBeUndefined();
    expect(media.poster).toBeUndefined();
    expect(media.gallery.some((src) => src.includes('platform'))).toBe(false);
  });

  it('links Cairn and Nexus to the guides on their own sites', () => {
    const nexus = FALLBACK_PROJECTS.find((p) => p.title.startsWith('Nexus')) as Project;
    expect(workMedia(cairn).reading.map((r) => r.href)).toEqual([
      'https://cairnpaas.dev/compare/heroku',
      'https://cairnpaas.dev/compare/coolify',
      'https://cairnpaas.dev/compare/dokku',
    ]);
    expect(workMedia(nexus).reading.map((r) => r.href)).toEqual([
      'https://nexus.pratyushes.dev/claude-code-memory',
      'https://nexus.pratyushes.dev/cursor-vs-claude-code',
      'https://nexus.pratyushes.dev/codex-vs-claude-code',
    ]);
  });
});
