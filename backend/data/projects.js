const projects = [
  {
    title: 'OvieraCore — Attendance, Payroll and Invoicing for Small Businesses',
    client: 'OvieraCore',
    shortDescription:
      'One workspace instead of five spreadsheets: clock-ins, leave approvals, monthly payroll with payslips, and invoices for small and growing businesses in India.',
    fullDescription: `OvieraCore needed a single product its customers could run their month in: who came in, who is on leave, what everyone is paid, and which invoices are still open. Before, that lived in separate spreadsheets that never agreed with each other.

I built the whole product: a React workspace with separate pages for people, attendance, leave, payroll, invoices, projects, time tracking, CRM and reports, and an Express API on MongoDB that uses transactions so a payroll run or an invoice is never half-saved. Company admins create accounts and control which areas each person can see.

It runs on Kubernetes with separate development, staging and production environments, and production scales automatically between two and six copies with load.`,
    features: [
      'Attendance and leave approvals',
      'Payroll runs and payslips',
      'Invoices and payments',
      'Projects, time tracking and CRM',
      'Role-based access per company',
      'Staging and production environments'
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Kubernetes'],
    link: 'https://ovieracore.com/',
    category: 'Web',
    source: 'manual',
    sourceUrl: 'https://ovieracore.com/',
    featured: true,
    deployment: {
      type: 'Web Application',
      platform: 'Kubernetes (self-hosted, autoscaling)',
      url: 'https://ovieracore.com/',
      details: 'React app and Express API in containers; production autoscales from 2 to 6 replicas on CPU.',
      ciCd: 'Git-based deploys to development, staging and production.'
    },
    architecture: {
      title: 'How OvieraCore Works',
      steps: [
        { icon: '🖥️', label: 'Workspace app', description: 'React pages for people, attendance, payroll, invoices and reports, with shared data caching.' },
        { icon: '🔐', label: 'Company accounts', description: 'Admins create accounts and choose which areas each person can open.' },
        { icon: '🧾', label: 'Safe money writes', description: 'Express API on MongoDB transactions, so payroll runs and invoices save completely or not at all.' },
        { icon: '☁️', label: 'Three environments', description: 'Development, staging and production on Kubernetes; production scales with load.' }
      ]
    },
    status: { phase: 'Production', since: '2026' }
  },
  {
    title: 'Pure Path Lab — Pathology Lab Website, Gonda',
    client: 'Pure Path Lab, Gonda',
    shortDescription:
      'Patients find their test reports on their phone, check what a test costs and book a visit, instead of calling or coming back to the lab.',
    fullDescription: `Pure Path Lab is a pathology and imaging lab beside the District Hospital in Gonda. Patients used to call or come back in person to ask whether a report was ready and what a test would cost.

The website answers both. A patient enters their mobile number and year of birth, or asks for a code on their phone, and sees their reports. The price list comes straight from the lab's own list, a visit can be booked online and paid at the lab, and the page shows whether the lab is open right now and how to get there.

It is a fast single-page site served from a Mumbai edge, written for patients first, with Hindi alongside English.`,
    features: [
      'Report lookup by mobile number',
      'Test price list',
      'Online booking, pay at the lab',
      'Open-now hours and directions'
    ],
    tags: ['Vite', 'Vercel'],
    link: 'https://www.shivammishra.in/',
    category: 'Web',
    source: 'manual',
    sourceUrl: 'https://www.shivammishra.in/',
    featured: true,
    deployment: {
      type: 'Website',
      platform: 'Vercel (Mumbai edge)',
      url: 'https://www.shivammishra.in/',
      details: 'Single-page site served from the Mumbai edge.',
      ciCd: 'Deploys on push.'
    },
    architecture: {
      title: 'How a patient uses it',
      steps: [
        { icon: '💳', label: 'Check the price', description: 'Prices come from the lab’s own list before anyone travels.' },
        { icon: '📅', label: 'Book the visit', description: 'Book online and pay at the lab.' },
        { icon: '🧪', label: 'Give the sample', description: 'The page shows opening hours and directions to the lab.' },
        { icon: '📱', label: 'Get the report', description: 'Mobile number plus year of birth, or a code sent to the phone, opens the report.' }
      ]
    },
    status: { phase: 'Production', since: '2026' }
  },
  {
    title: 'CAPS Automation — Operations Portal',
    client: 'CAPS, Christ University (Kengeri campus)',
    shortDescription:
      'Official CAPS ops stack: events, certificates, RAG reports, worklogs, Google sync, Kubernetes, and a role-aware remote MCP. Live at worklog.capskengeri.com.',
    fullDescription: `CAPS Automation is the operations system for Centre for Academic and Professional Support at CHRIST University, Kengeri — not a single events form.

A React PWA talks to an Express API with JWT, Google OAuth and API keys. Volunteer through super-admin roles gate both REST and a Streamable HTTP MCP server with OAuth 2.1 PKCE. Domain services cover events, custom forms, certificate templates, public verification, worklogs, meeting minutes, inventory, bookings and SMTP mail.

Background workers handle registrations, notifications, Google photo sync, token renewal and scheduled reports. Weekly, period and session reports can go through embeddings and a RAG path into DOCX. Mongo and Redis sit behind Kubernetes and Infisical, with Socket.IO on a Redis adapter for live updates.`,
    features: [
      'Events, custom forms and registration workers',
      'Certificate templates and public verify',
      'Weekly, period, session and RAG reports',
      'Worklogs, MOMs, inventory and bookings',
      'Remote MCP with OAuth PKCE',
      'Kubernetes, Infisical, Redis, Google Drive'
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Redis', 'MCP', 'Kubernetes'],
    link: 'https://worklog.capskengeri.com/',
    repo: 'https://gitlab.com/techtank.capskengeri/CAPS-Automation',
    category: 'Web',
    source: 'gitlab',
    sourceUrl: 'https://gitlab.com/techtank.capskengeri/CAPS-Automation',
    featured: true,
    languageStats: [
      { name: 'JavaScript', percent: 84, color: '#F7DF1E' },
      { name: 'CSS', percent: 16, color: '#563D7C' }
    ],
    deployment: {
      type: 'Progressive Web Application',
      platform: 'Cloudflare / VPS (worklog.capskengeri.com)',
      url: 'https://worklog.capskengeri.com/',
      details: 'React PWA + Node/Express + Mongo + Redis on Kubernetes. Infisical for secrets. Remote MCP at /mcp.',
      ciCd: 'GitLab CI on merge to main.'
    },
    architecture: {
      title: 'How CAPS Automation Works',
      steps: [
        {
          icon: '🔐',
          label: 'Identity and policy',
          description:
            'JWT, Google OAuth, API keys and device sessions under volunteer to super-admin. The same predicates gate REST and MCP.'
        },
        {
          icon: '📅',
          label: 'Event operations',
          description:
            'Custom forms, registration mail, a registration worker and device heartbeats. Photos sync to Google Drive.'
        },
        {
          icon: '📜',
          label: 'Certificates and mail',
          description:
            'Template engine plus pdf-lib render certificates. Public verify and SMTP send them. Secrets stay in Infisical.'
        },
        {
          icon: '📊',
          label: 'Reports and RAG',
          description:
            'Scheduled weekly, period and session reports. Embeddings turn monthly ops notes into leadership DOCX.'
        },
        {
          icon: '👥',
          label: 'Coordination plane',
          description:
            'Worklogs, minutes, inventory, bookings and Socket.IO notifications on Mongo and Redis in Kubernetes.'
        },
        {
          icon: '🤖',
          label: 'Remote MCP',
          description:
            'Streamable HTTP MCP with OAuth 2.1 PKCE calls the same services. It does not HTTP-proxy REST.'
        }
      ]
    },
    techDetails: [
      {
        title: 'Offline PWA queue',
        description: 'Attendance and forms queue locally and sync when connectivity returns.',
        category: 'UX',
        tags: ['PWA', 'Offline']
      },
      {
        title: 'Five-tier RBAC',
        description: 'Granular permissions from volunteer to super admin with audited actions.',
        category: 'Security',
        tags: ['RBAC', 'Audit']
      }
    ],
    status: { phase: 'Production', since: '2025', ciStatus: 'Passing', deploymentType: 'Vercel' },
    timeline: {
      start: '2025',
      end: 'Active',
      history: [
        { phase: 'MVP', date: '2025', completed: true },
        { phase: 'Events & attendance', date: 'Early 2026', completed: true },
        { phase: 'Certificates & reports', date: 'Mid 2026', completed: true },
        { phase: 'PWA hardening', date: 'Present', completed: false }
      ]
    }
  },
  {
    title: 'Cairn — Run Your Apps on Your Own Servers',
    product: true,
    shortDescription:
      'Turns your own Ubuntu servers into a developer platform: deploy from Git, get databases, secrets, monitoring and failover, without stitching tools together.',
    fullDescription: `Cairn is my product for teams that want the convenience of a hosted platform but need to run on their own servers.

One install turns an Ubuntu server, or a group of three, into a place where a team deploys apps from GitHub or GitLab, gets PostgreSQL, MongoDB, Redis and file storage with backups, keeps encrypted secrets, and sees logs, metrics, errors, uptime checks and alerts in one portal. Each project gets development, staging and production with one-click rollback.

The high-availability profile is tested by switching servers off under load. A built-in MCP server lets AI assistants read project state and run approved commands, with risky actions held for a person to approve. Cairn is free for personal use and sold per server for companies.`,
    features: [
      'Deploy from Git with rollback',
      'Databases and storage with backups',
      'Monitoring, alerts and status pages',
      'Failover across three servers',
      'Two-factor sign-in and per-project roles',
      'MCP server for AI assistants'
    ],
    tags: ['Go', 'Kubernetes', 'k3s', 'Argo CD', 'PostgreSQL'],
    link: 'https://cairnpaas.dev/',
    repo: 'https://github.com/Mpratyush54/server-automation',
    category: 'DevOps',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/server-automation',
    featured: true,
    deployment: {
      type: 'Self-hosted platform',
      platform: 'Ubuntu 22.04+ (k3s)',
      url: 'https://cairnpaas.dev/',
      details: 'One command installs and wires k3s, Argo CD, CloudNativePG, Grafana and the Cairn portal.',
      ciCd: 'Signed releases; GitHub Actions with security scanning.'
    },
    architecture: {
      title: 'How Cairn Works',
      steps: [
        { icon: '📦', label: 'Install', description: 'One command on Ubuntu installs k3s and the platform services.' },
        { icon: '🔁', label: 'Deploy from Git', description: 'Argo CD syncs each branch to its environment, with history and rollback.' },
        { icon: '🗄️', label: 'Data and secrets', description: 'PostgreSQL, MongoDB, Redis and S3 storage per environment, with backups and encrypted settings.' },
        { icon: '📈', label: 'Watch and recover', description: 'Logs, metrics, alerts and three-server failover keep apps up when a server fails.' }
      ]
    },
    status: { phase: 'Production', since: '2026' }
  },
  {
    title: 'Invigil — Online Exam Proctoring',
    product: true,
    shortDescription:
      'Supervises online exams through the candidate’s laptop and a paired Android phone that watches the desk. Checks raise flags; invigilators review the evidence and decide.',
    fullDescription: `Invigil is my proctoring product for universities, schools and exam boards running supervised exams online. A webcam only sees a face; Invigil adds a paired Android phone propped beside the laptop that watches the desk and the room.

Checks run on servers in India and raise flags with the clip attached, so an invigilator can clear or act on each one from a single console that shows every candidate's views on one wall. A person makes every decision. If a connection drops, the lost time is given back to the candidate.

The rules and thresholds are written down, recording starts only at a flag, and data handling is written for India's DPDP Act, 2023.`,
    features: [
      'Laptop plus paired phone desk view',
      'Flags with video evidence',
      'One live console for invigilators',
      'Outage time given back',
      'Hosted in India, DPDP-ready'
    ],
    tags: ['Python', 'Computer vision', 'WebSocket', 'Android'],
    link: 'https://invigil.tech/',
    repo: 'https://github.com/Mpratyush54/Phone-Proctor',
    category: 'Backend',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/Phone-Proctor',
    featured: true,
    architecture: {
      title: 'How Invigil Works',
      steps: [
        { icon: '💻', label: 'Laptop runs the exam', description: 'The exam page and webcam stream from the candidate’s laptop.' },
        { icon: '📱', label: 'Phone watches the desk', description: 'A paired Android phone streams the desk and room the webcam can’t see.' },
        { icon: '🚩', label: 'Servers raise flags', description: 'Checks in India flag events such as extra faces, with the clip attached.' },
        { icon: '🧑‍⚖️', label: 'Invigilators decide', description: 'A person reviews every flag from one console and clears or acts on it.' }
      ]
    },
    status: { phase: 'Production', since: '2026' }
  },
  {
    title: 'Nexus — Shared Memory for AI Coding Agents',
    product: true,
    shortDescription:
      'A desktop app and cloud server that gives Claude Code, Codex, Cursor and other coding agents one shared memory and one chat, with every change reviewable.',
    fullDescription: `Nexus is my product for developers who use several AI coding agents. Each agent normally starts from nothing; with Nexus they share one memory, so the next chat starts from what the last one decided.

Nexus captures chats from the app, the terminal or the editor, strips secrets before anything is stored, and keeps one memory per project. Any agent can ask why a line changed, agents keep working in the background and ask before they act, and every change can be reviewed or undone. Projects can be shared with a team.

It ships as a Windows desktop app, with Mac in beta and a web version, on a Go backend.`,
    features: [
      'Works with Claude Code, Codex, Cursor and more',
      'One shared memory per project',
      'Secrets removed before storage',
      'Review or undo any change',
      'Team project sharing'
    ],
    tags: ['Go', 'Desktop app', 'MCP', 'Terraform'],
    link: 'https://nexus.pratyushes.dev/',
    repo: 'https://github.com/Mpratyush54/nexus',
    category: 'Backend',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/nexus',
    featured: true,
    architecture: {
      title: 'How Nexus Works',
      steps: [
        { icon: '💬', label: 'Capture', description: 'Chats from the app, terminal or editor flow into Nexus.' },
        { icon: '🧹', label: 'Clean', description: 'Secrets and private data are removed before anything is stored.' },
        { icon: '🧠', label: 'Remember', description: 'One memory per project records decisions and why lines changed.' },
        { icon: '↩️', label: 'Reuse and review', description: 'The next agent starts with context; every change can be reviewed or undone.' }
      ]
    },
    status: { phase: 'Production', since: '2026' }
  },
  {
    title: 'ClassStream — Live Education Platform',
    shortDescription:
      'Production LMS with DRM-protected DASH video, RTMP live ingest, Socket.IO chat, and an Angular PWA — live at school.pratyushes.dev.',
    fullDescription: `ClassStream is a solo-built school platform: content delivery, live classes, notes, notifications, and admin workflows in one product.

The hard part is the secure streaming path — FFmpeg transcodes to 1080p/720p/480p, Bento4 packages MPEG-DASH with CENC ClearKey, and a two-step key API (/issue-key then /get-key) blocks offline key extraction. Node.js + Express (~45 REST endpoints) over MySQL + MongoDB; Angular PWA on the front; RTMP ingest via node-media-server for live sessions.`,
    features: [
      'DASH + ClearKey DRM',
      'RTMP live ingest',
      'Socket.IO chat',
      'Cross-device notes',
      'Role-based access',
      'PWA / offline shell'
    ],
    tags: ['Angular', 'Node.js', 'TypeScript', 'DRM', 'Socket.io', 'MySQL', 'MongoDB'],
    link: 'https://school.pratyushes.dev/',
    frontendRepo: 'https://github.com/Mpratyush54/classstream-frontend',
    backendRepo: 'https://github.com/Mpratyush54/classstream-backend',
    category: 'Web',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/classstream-frontend',
    featured: true,
    languageStats: [
      { name: 'JavaScript', percent: 48, color: '#F7DF1E' },
      { name: 'CSS', percent: 22, color: '#563D7C' },
      { name: 'TypeScript', percent: 8, color: '#3178C6' },
      { name: 'HTML', percent: 8, color: '#E34C26' },
      { name: 'Python', percent: 5, color: '#3776AB' },
      { name: 'SCSS', percent: 4, color: '#C6538C' }
    ],
    deployment: {
      type: 'Web Application',
      platform: 'Vercel (frontend) + self-hosted VPS (backend)',
      url: 'https://school.pratyushes.dev/',
      details:
        'Angular PWA on Vercel. Node/Express on VPS with PM2. MySQL + MongoDB. Media pipeline with FFmpeg and Bento4.',
      ciCd: 'GitHub Actions for build and deploy on main.'
    },
    architecture: {
      title: 'How ClassStream Works',
      steps: [
        {
          icon: '🎬',
          label: 'Ingest & package',
          description: 'Uploads and RTMP live feeds are transcoded and packaged as encrypted DASH.'
        },
        {
          icon: '🔑',
          label: 'Two-step DRM keys',
          description: 'Short-lived dummy keys first; real ClearKey material only after session validation.'
        },
        {
          icon: '📡',
          label: 'Live interaction',
          description: 'Socket.IO carries chat and class events while students watch adaptive streams.'
        },
        {
          icon: '💾',
          label: 'Dual datastore',
          description: 'MySQL for relational school data; MongoDB for audits and streaming key logs.'
        }
      ]
    },
    techDetails: [
      {
        title: 'DASH + ClearKey DRM',
        description: 'Adaptive bitrate with per-session keys issued only to authenticated viewers.',
        category: 'Security',
        tags: ['DRM', 'DASH']
      },
      {
        title: 'Angular PWA',
        description: 'Standalone components, Signals, service worker caching for notes and shell.',
        category: 'UX',
        tags: ['PWA', 'Angular']
      }
    ],
    status: { phase: 'Production', since: '2023', ciStatus: 'Passing', deploymentType: 'Vercel' },
    timeline: {
      start: 'Dec 2022',
      end: 'Active',
      history: [
        { phase: 'Backend', date: 'Dec 2022', completed: true },
        { phase: 'Frontend', date: 'Dec 2023', completed: true },
        { phase: 'DRM streaming', date: '2024', completed: true },
        { phase: 'Ongoing improvements', date: 'Present', completed: false }
      ]
    }
  },
  {
    title: 'CAPS Kengeri — Club Website',
    client: 'CAPS, Christ University (Kengeri campus)',
    shortDescription:
      'Official CAPS club site with SEO, 3-tier publishing RBAC, and content moderation — live at capskengeri.com.',
    fullDescription: `Public face of CAPS at CHRIST University, Kengeri: events, team, and club information with an admin publishing workflow.

React + TypeScript, JSON-LD / sitemap SEO work, and moderated content workflows (admin / editor / moderator) with blocked-words filtering.`,
    features: [
      'SEO + structured data',
      '3-tier content RBAC',
      'Blocked-words moderation',
      'Event & team pages',
      'Responsive UI'
    ],
    tags: ['React', 'TypeScript', 'SEO', 'RBAC'],
    link: 'https://capskengeri.com/',
    repo: 'https://gitlab.com/techtank.capskengeri-group/caps-kengeri',
    category: 'Web',
    source: 'gitlab',
    sourceUrl: 'https://gitlab.com/techtank.capskengeri-group/caps-kengeri',
    featured: false,
    languageStats: [
      { name: 'TSX', percent: 91, color: '#3178C6' },
      { name: 'CSS', percent: 5, color: '#563D7C' },
      { name: 'JavaScript', percent: 2, color: '#F7DF1E' },
      { name: 'TypeScript', percent: 1, color: '#3178C6' }
    ],
    deployment: {
      type: 'Web Application',
      platform: 'Vercel (capskengeri.com)',
      url: 'https://capskengeri.com/',
      details: 'React frontend with Node API and PostgreSQL.',
      ciCd: 'GitLab CI with SEO checks.'
    },
    architecture: {
      title: 'How CAPS Kengeri Works',
      steps: [
        {
          icon: '🌐',
          label: 'Public site',
          description: 'Visitors browse events, team, and club info on SEO-tuned pages.'
        },
        {
          icon: '🔐',
          label: 'Admin roles',
          description: 'Editors draft; moderators approve; admins publish.'
        },
        {
          icon: '🚫',
          label: 'Moderation',
          description: 'Blocked words flag or reject unsafe content before it goes live.'
        }
      ]
    },
    techDetails: [
      {
        title: 'SEO-first public surface',
        description: 'JSON-LD, sitemaps, and Core Web Vitals tuning for discoverability.',
        category: 'Performance',
        tags: ['SEO', 'JSON-LD']
      }
    ],
    status: { phase: 'Production', since: '2025', ciStatus: 'Passing', deploymentType: 'Vercel' },
    timeline: {
      start: '2025',
      end: 'Active',
      history: [
        { phase: 'Launch', date: '2025', completed: true },
        { phase: 'Admin panel', date: 'Early 2026', completed: true },
        { phase: 'Moderation', date: '2026', completed: true }
      ]
    }
  },
  {
    title: 'PathFinder — AI Career Guidance',
    client: 'OPT, CAPS Kengeri',
    shortDescription:
      'Three GPT-4o-mini engines (Vision, Ikigai, task-match) with strict JSON schemas on React/TypeScript + Node + Supabase.',
    fullDescription: `Vision-You helps students explore careers through three structured LLM pipelines: a Vision identity summary, an Ikigai analysis, and task-based career matching (including India vs abroad scope).

Each Express route enforces schema-shaped JSON, strips markdown, and falls back gracefully on parse failure. Frontend is React + TypeScript + Tailwind; persistence on Supabase.`,
    features: [
      'Vision summary engine',
      'Ikigai assessment',
      'Task-based career match',
      'Strict JSON output validation',
      'Supabase persistence'
    ],
    tags: ['React', 'TypeScript', 'OpenAI', 'Supabase', 'TailwindCSS'],
    link: 'https://path-finder-ten-xi.vercel.app',
    repo: 'https://github.com/Mpratyush54/Vision-You',
    category: 'Web',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/Vision-You',
    featured: true,
    languageStats: [
      { name: 'TypeScript', percent: 85, color: '#3178C6' },
      { name: 'JavaScript', percent: 10, color: '#F7DF1E' },
      { name: 'CSS', percent: 5, color: '#563D7C' }
    ],
    deployment: {
      type: 'Web Application',
      platform: 'Vercel + Node API',
      url: 'https://path-finder-ten-xi.vercel.app',
      details: 'Vite frontend with Express AI routes and Supabase storage.',
      ciCd: 'Vercel on push.'
    },
    architecture: {
      title: 'How Vision-You Works',
      steps: [
        {
          icon: '📝',
          label: 'Assessment input',
          description: 'Users complete values, skills, lifestyle, and task preference forms.'
        },
        {
          icon: '🤖',
          label: 'Engine routing',
          description: 'Dedicated GPT-4o-mini routes with temperature and token budgets per engine.'
        },
        {
          icon: '📊',
          label: 'Validated JSON',
          description: 'Schema checks and markdown stripping before UI render.'
        },
        {
          icon: '💾',
          label: 'Save & revisit',
          description: 'Results land in Supabase for cross-session comparison.'
        }
      ]
    },
    techDetails: [
      {
        title: 'Strict JSON enforcement',
        description: 'Prompts include explicit schemas; failed parses never crash the UI.',
        category: 'Reliability',
        tags: ['JSON', 'LLM']
      }
    ],
    status: { phase: 'Development', since: '2026-05', ciStatus: 'Not Configured', deploymentType: 'Vercel' },
    timeline: {
      start: 'May 2026',
      end: 'Active',
      history: [
        { phase: 'Vision engine', date: 'May 2026', completed: true },
        { phase: 'Ikigai engine', date: 'Jun 2026', completed: true },
        { phase: 'Task matching', date: 'Jul 2026', completed: true },
        { phase: 'Supabase polish', date: 'Present', completed: false }
      ]
    }
  },
  {
    title: 'Ambue — Pharma Reporting Platform',
    shortDescription:
      'Angular + Node/Express + MySQL pharmaceutical reporting with JWT RBAC (MR / Manager / Admin) — ran ~1 year in production on AWS EC2.',
    fullDescription: `Ambue is an industry client project: field reporting and inventory-oriented workflows for pharmaceutical teams.

Role-based REST APIs on Node.js + Express + MySQL with JWT auth, Angular client, and AWS EC2 deployment. Related scanner/backend work lives in the Ambue monorepo for barcode-oriented flows.`,
    features: [
      'JWT RBAC (MR / Manager / Admin)',
      'Reporting APIs',
      'Angular client',
      'AWS EC2 production deploy',
      'Barcode / inventory extensions'
    ],
    tags: ['Angular', 'Node.js', 'MySQL', 'AWS', 'JWT'],
    repo: 'https://github.com/Mpratyush54/Ambue-pharmacutical-scanner-android-web-backend',
    category: 'Web',
    source: 'github',
    sourceUrl: 'https://github.com/Mpratyush54/Ambue-pharmacutical-scanner-android-web-backend',
    featured: true,
    languageStats: [
      { name: 'JavaScript', percent: 67, color: '#F7DF1E' },
      { name: 'CSS', percent: 18, color: '#563D7C' },
      { name: 'HTML', percent: 9, color: '#E34C26' },
      { name: 'TypeScript', percent: 4, color: '#3178C6' }
    ],
    deployment: {
      type: 'Web + Android companion',
      platform: 'AWS EC2 + APK',
      url: '',
      details: 'Production EC2 deploy for ~1 year; scanner APK for field flows.',
      ciCd: 'Manual releases.'
    },
    architecture: {
      title: 'How Ambue Works',
      steps: [
        {
          icon: '🔐',
          label: 'Role login',
          description: 'JWT carries MR / Manager / Admin claims into API middleware.'
        },
        {
          icon: '📝',
          label: 'Field reports',
          description: 'Reps submit structured reports; managers review and escalate.'
        },
        {
          icon: '📷',
          label: 'Optional scan path',
          description: 'Barcode flows verify product batches and update inventory counts.'
        },
        {
          icon: '☁️',
          label: 'AWS hosting',
          description: 'Node API and static Angular assets on EC2 behind Nginx.'
        }
      ]
    },
    techDetails: [
      {
        title: 'RBAC-first API design',
        description: 'Every reporting route is gated by role — field vs management surfaces stay separated.',
        category: 'Security',
        tags: ['JWT', 'RBAC']
      }
    ],
    status: { phase: 'Production', since: '2023-12', ciStatus: 'Not Configured' },
    timeline: {
      start: 'Dec 2023',
      end: '2024',
      history: [
        { phase: 'API + Angular', date: '2023–2024', completed: true },
        { phase: 'EC2 production', date: '2024', completed: true },
        { phase: 'Scanner extensions', date: '2024–2025', completed: true }
      ]
    }
  },
  {
    title: 'Dive Into Self — Online Therapy Practice Website',
    client: 'Dive Into Self',
    shortDescription:
      'Website for an online therapy practice: services, therapist discovery and free discovery-call booking for young adults in India.',
    fullDescription: `Dive Into Self offers online therapy, corporate employee-assistance programmes, psychiatric care and support groups for young adults in India.

I worked on the practice's website: service pages for each offering, a free discovery-call booking flow, and search-focused pages so people looking for therapy online can find it.`,
    features: ['Service pages', 'Discovery-call booking', 'Search-focused pages'],
    tags: ['Next.js', 'MongoDB'],
    link: 'https://www.diveintoself.in/',
    category: 'Web',
    source: 'manual',
    sourceUrl: 'https://www.diveintoself.in/',
    featured: false,
    status: { phase: 'Production', since: '2026' }
  }
];

module.exports = projects;
