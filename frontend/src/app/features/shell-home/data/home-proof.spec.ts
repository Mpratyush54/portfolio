import { HOME_PROOF } from './home-proof';

describe('Home proof strip', () => {
  it('links each real project to its case study with an existing screenshot', () => {
    expect(HOME_PROOF.map(p => [p.name, p.link])).toEqual([
      ['OvieraCore', '/work/1'],
      ['Pure Path Lab', '/work/2'],
      ['Cairn', '/work/3'],
      ['Invigil', '/work/4'],
      ['Nexus', '/work/5'],
    ]);
    for (const p of HOME_PROOF) {
      expect(p.image).toMatch(/^\/images\/work\/[a-z]+-live\.jpg$/);
      expect(p.line.length).toBeLessThan(70);
    }
  });
});
