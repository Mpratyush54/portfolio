import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { PublicHeaderComponent, QUOTE_CTA } from '../../../shared/ui/public-header/public-header';
import { SiteFooterComponent } from '../../../shared/ui/site-footer/site-footer';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, PublicHeaderComponent, SiteFooterComponent],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  readonly cta = QUOTE_CTA;

  readonly offers = [
    {
      title: 'Web apps',
      text: 'Customer-facing apps with sign-ups, bookings, payments and dashboards — built to work properly on phones and desktops.',
    },
    {
      title: 'Internal tools',
      text: 'Admin panels and workflow tools that replace spreadsheets, copy-paste and manual follow-ups for your team.',
    },
    {
      title: 'SaaS products',
      text: 'Multi-user products with accounts, roles and a backend designed to grow with your customers.',
    },
    {
      title: 'Hosting and running them',
      text: 'Deployment to your domain and cloud account, with ongoing hosting and care available when you want it.',
    },
  ];

  readonly steps = [
    {
      title: 'Scope',
      text: 'You send a short brief. I ask the questions that matter and write down exactly what will be built.',
    },
    {
      title: 'Fixed quote',
      text: 'You get a written quotation with the price, milestones and timeline. Work starts only after you accept it.',
    },
    {
      title: 'Weekly updates',
      text: 'You see progress every week and review each milestone before it is signed off.',
    },
    {
      title: 'Handover',
      text: 'You receive the source code, setup notes and access. Fixes against the agreed scope are covered for 30 days after launch.',
    },
  ];

  readonly tools = [
    'Node.js',
    'Python',
    'Angular',
    'React',
    'Flutter',
    'React Native',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'WebSockets',
    'Docker',
    'Kubernetes',
  ];

  constructor() {
    inject(Title).setTitle('About | Pratyush Mishra');
    inject(Meta).updateTag({
      name: 'description',
      content:
        'Pratyush Mishra builds, hosts and looks after web apps, internal tools and SaaS products for businesses. Fixed written quotes, weekly updates and a clean handover.',
    });
  }
}
