import { HOME_SERVICES } from './home-services';

describe('Home "What I build" list', () => {
  it('names the four services with one short line each', () => {
    expect(HOME_SERVICES.map(s => s.title)).toEqual([
      'Web apps & portals',
      'Internal tools',
      'SaaS products',
      'Hosting & support',
    ]);
    for (const s of HOME_SERVICES) expect(s.line.length).toBeLessThan(80);
  });
});
