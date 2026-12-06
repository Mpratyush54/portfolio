/** Home proof strip — real, shipped work. Each links to its case study. */
export interface HomeProofItem {
  name: string;
  kind: 'Client' | 'Product';
  line: string;
  image: string;
  link: string;
}

export const HOME_PROOF: readonly HomeProofItem[] = [
  {
    name: 'OvieraCore',
    kind: 'Client',
    line: 'HR, attendance, payroll and invoices for small businesses.',
    image: '/images/work/ovieracore-live.jpg',
    link: '/work/1',
  },
  {
    name: 'Pure Path Lab',
    kind: 'Client',
    line: 'A Gonda pathology lab: online reports, prices and booking.',
    image: '/images/work/purepath-live.jpg',
    link: '/work/2',
  },
  {
    name: 'Cairn',
    kind: 'Product',
    line: 'Self-hosted platform for deploying and running apps.',
    image: '/images/work/cairn-live.jpg',
    link: '/work/3',
  },
  {
    name: 'Invigil',
    kind: 'Product',
    line: 'Online exam proctoring with a paired phone camera.',
    image: '/images/work/invigil-live.jpg',
    link: '/work/4',
  },
  {
    name: 'Nexus',
    kind: 'Product',
    line: 'Shared memory for AI coding agents.',
    image: '/images/work/nexus-live.jpg',
    link: '/work/5',
  },
];
