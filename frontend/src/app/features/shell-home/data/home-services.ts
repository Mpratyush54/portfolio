/** "What I build" — one line each, in plain words a business owner would use. */
export interface HomeService {
  title: string;
  line: string;
}

export const HOME_SERVICES: readonly HomeService[] = [
  {
    title: 'Web apps & portals',
    line: 'Booking sites, client portals and dashboards your customers log in to.',
  },
  {
    title: 'Internal tools',
    line: 'HR, attendance, billing and stock tools that replace the spreadsheets.',
  },
  {
    title: 'SaaS products',
    line: 'From first version to paying users: accounts, payments, admin.',
  },
  {
    title: 'Hosting & support',
    line: 'I host it, watch it, back it up and fix it when something breaks.',
  },
];
