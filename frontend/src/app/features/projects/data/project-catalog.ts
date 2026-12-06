import { Project } from '../models/project.model';

/** Client work proves delivery; products prove I can build and run a whole thing. */
export type WorkGroup = 'client' | 'product' | 'other';

export function workGroup(project: Project): WorkGroup {
  if (project.client) return 'client';
  if (project.product) return 'product';
  return 'other';
}

export function workKindLabel(project: Project): string {
  const group = workGroup(project);
  if (group === 'client') return 'Client project';
  if (group === 'product') return 'My product';
  return 'Project';
}

// Full mirror of backend/data/projects.js (shown when the API is unreachable).
export const FALLBACK_PROJECTS: Project[] = [
  {
    "_id": "1",
    "title": "OvieraCore — Attendance, Payroll and Invoicing for Small Businesses",
    "client": "OvieraCore",
    "shortDescription": "Attendance, leave, payroll and invoices for small businesses, in one workspace instead of five spreadsheets.",
    "fullDescription": "OvieraCore needed a single product its customers could run their month in: who came in, who is on leave, what everyone is paid, and which invoices are still open. Before, that lived in separate spreadsheets that never agreed with each other.\n\nI built the whole product: a React workspace with separate pages for people, attendance, leave, payroll, invoices, projects, time tracking, CRM and reports, and an Express API on MongoDB that uses transactions so a payroll run or an invoice is never half-saved. Company admins create accounts and control which areas each person can see.\n\nIt runs on Kubernetes with separate development, staging and production environments, and production scales automatically between two and six copies with load.",
    "features": [
      "Attendance and leave approvals",
      "Payroll runs and payslips",
      "Invoices and payments",
      "Projects, time tracking and CRM",
      "Role-based access per company",
      "Staging and production environments"
    ],
    "tags": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Kubernetes"
    ],
    "link": "https://ovieracore.com/",
    "category": "Web",
    "source": "manual",
    "sourceUrl": "https://ovieracore.com/",
    "featured": true,
    "deployment": {
      "type": "Web Application",
      "platform": "Kubernetes (self-hosted, autoscaling)",
      "url": "https://ovieracore.com/",
      "details": "React app and Express API in containers; production autoscales from 2 to 6 replicas on CPU.",
      "ciCd": "Git-based deploys to development, staging and production."
    },
    "architecture": {
      "title": "How OvieraCore Works",
      "steps": [
        {
          "icon": "🖥️",
          "label": "Workspace app",
          "description": "React pages for people, attendance, payroll, invoices and reports, with shared data caching."
        },
        {
          "icon": "🔐",
          "label": "Company accounts",
          "description": "Admins create accounts and choose which areas each person can open."
        },
        {
          "icon": "🧾",
          "label": "Safe money writes",
          "description": "Express API on MongoDB transactions, so payroll runs and invoices save completely or not at all."
        },
        {
          "icon": "☁️",
          "label": "Three environments",
          "description": "Development, staging and production on Kubernetes; production scales with load."
        }
      ]
    },
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "Small businesses were running their month across separate spreadsheets: one for attendance, one for leave, one for salaries, one for invoices. The numbers never agreed, and month-end meant hours of copying between them.",
      "built": [
        "A single workspace where staff clock in, request leave and see their payslips.",
        "Payroll runs that pull attendance and leave automatically, then produce payslips.",
        "Invoices and payments, plus projects, time tracking and a simple CRM.",
        "Company accounts with roles, so each person only sees what they should.",
        "Separate development, staging and production environments, with production scaling on demand."
      ],
      "outcome": "Live at ovieracore.com for small and growing businesses in India."
    }
  },
  {
    "_id": "2",
    "title": "Pure Path Lab — Pathology Lab Website, Gonda",
    "client": "Pure Path Lab, Gonda",
    "shortDescription": "Patients get reports on their phone, check test prices and book a visit, without calling the lab.",
    "fullDescription": "Pure Path Lab is a pathology and imaging lab beside the District Hospital in Gonda. Patients used to call or come back in person to ask whether a report was ready and what a test would cost.\n\nThe website answers both. A patient enters their mobile number and year of birth, or asks for a code on their phone, and sees their reports. The price list comes straight from the lab's own list, a visit can be booked online and paid at the lab, and the page shows whether the lab is open right now and how to get there.\n\nIt is a fast single-page site served from a Mumbai edge, written for patients first, with Hindi alongside English.",
    "features": [
      "Report lookup by mobile number",
      "Test price list",
      "Online booking, pay at the lab",
      "Open-now hours and directions"
    ],
    "tags": [
      "Vite",
      "Vercel"
    ],
    "link": "https://www.shivammishra.in/",
    "category": "Web",
    "source": "manual",
    "sourceUrl": "https://www.shivammishra.in/",
    "featured": true,
    "deployment": {
      "type": "Website",
      "platform": "Vercel (Mumbai edge)",
      "url": "https://www.shivammishra.in/",
      "details": "Single-page site served from the Mumbai edge.",
      "ciCd": "Deploys on push."
    },
    "architecture": {
      "title": "How a patient uses it",
      "steps": [
        {
          "icon": "💳",
          "label": "Check the price",
          "description": "Prices come from the lab’s own list before anyone travels."
        },
        {
          "icon": "📅",
          "label": "Book the visit",
          "description": "Book online and pay at the lab."
        },
        {
          "icon": "🧪",
          "label": "Give the sample",
          "description": "The page shows opening hours and directions to the lab."
        },
        {
          "icon": "📱",
          "label": "Get the report",
          "description": "Mobile number plus year of birth, or a code sent to the phone, opens the report."
        }
      ]
    },
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "Patients of a pathology lab in Gonda had to call or come back in person to ask whether a report was ready, and had no way to know what a test would cost before arriving.",
      "built": [
        "Report lookup with a mobile number and year of birth, or a code sent to the phone.",
        "A test price list taken straight from the lab’s own rates.",
        "Online booking, with payment at the lab.",
        "Live opening hours and directions, with Hindi alongside English."
      ],
      "outcome": "Live for patients of Pure Path Lab. Patients can check reports, prices and hours without calling."
    }
  },
  {
    "_id": "3",
    "title": "Cairn — Run Your Apps on Your Own Servers",
    "product": true,
    "shortDescription": "A self-hosted platform with Git deploys, databases, monitoring and failover built in.",
    "fullDescription": "Cairn is my product for teams that want the convenience of a hosted platform but need to run on their own servers.\n\nOne install turns an Ubuntu server, or a group of three, into a place where a team deploys apps from GitHub or GitLab, gets PostgreSQL, MongoDB, Redis and file storage with backups, keeps encrypted secrets, and sees logs, metrics, errors, uptime checks and alerts in one portal. Each project gets development, staging and production with one-click rollback.\n\nThe high-availability profile is tested by switching servers off under load. A built-in MCP server lets AI assistants read project state and run approved commands, with risky actions held for a person to approve. Cairn is free for personal use and sold per server for companies.",
    "features": [
      "Deploy from Git with rollback",
      "Databases and storage with backups",
      "Monitoring, alerts and status pages",
      "Failover across three servers",
      "Two-factor sign-in and per-project roles",
      "MCP server for AI assistants"
    ],
    "tags": [
      "Go",
      "Kubernetes",
      "k3s",
      "Argo CD",
      "PostgreSQL"
    ],
    "link": "https://cairnpaas.dev/",
    "repo": "https://github.com/Mpratyush54/server-automation",
    "category": "DevOps",
    "source": "github",
    "sourceUrl": "https://github.com/Mpratyush54/server-automation",
    "featured": true,
    "deployment": {
      "type": "Self-hosted platform",
      "platform": "Ubuntu 22.04+ (k3s)",
      "url": "https://cairnpaas.dev/",
      "details": "One command installs and wires k3s, Argo CD, CloudNativePG, Grafana and the Cairn portal.",
      "ciCd": "Signed releases; GitHub Actions with security scanning."
    },
    "architecture": {
      "title": "How Cairn Works",
      "steps": [
        {
          "icon": "📦",
          "label": "Install",
          "description": "One command on Ubuntu installs k3s and the platform services."
        },
        {
          "icon": "🔁",
          "label": "Deploy from Git",
          "description": "Argo CD syncs each branch to its environment, with history and rollback."
        },
        {
          "icon": "🗄️",
          "label": "Data and secrets",
          "description": "PostgreSQL, MongoDB, Redis and S3 storage per environment, with backups and encrypted settings."
        },
        {
          "icon": "📈",
          "label": "Watch and recover",
          "description": "Logs, metrics, alerts and three-server failover keep apps up when a server fails."
        }
      ]
    },
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "Teams that must run on their own servers usually spend weeks wiring Kubernetes, CI, databases, secrets and monitoring together, and then have to keep all of it working.",
      "built": [
        "One command that turns an Ubuntu server, or a group of three, into a ready platform.",
        "Deploys from GitHub or GitLab, with development, staging and production per project and one-click rollback.",
        "PostgreSQL, MongoDB, Redis and file storage with backups and restore tests.",
        "Logs, metrics, alerts and status pages in one portal; failover tested by switching servers off under load.",
        "A built-in MCP server so AI assistants can help, with risky actions held for a person to approve."
      ],
      "outcome": "Released and maintained as a product at cairnpaas.dev: free for personal use, sold per server for companies."
    }
  },
  {
    "_id": "4",
    "title": "Invigil — Online Exam Proctoring",
    "product": true,
    "shortDescription": "Online exam proctoring with a second view of the desk from a paired phone. People make every decision.",
    "fullDescription": "Invigil is my proctoring product for universities, schools and exam boards running supervised exams online. A webcam only sees a face; Invigil adds a paired Android phone propped beside the laptop that watches the desk and the room.\n\nChecks run on servers in India and raise flags with the clip attached, so an invigilator can clear or act on each one from a single console that shows every candidate's views on one wall. A person makes every decision. If a connection drops, the lost time is given back to the candidate.\n\nThe rules and thresholds are written down, recording starts only at a flag, and data handling is written for India's DPDP Act, 2023.",
    "features": [
      "Laptop plus paired phone desk view",
      "Flags with video evidence",
      "One live console for invigilators",
      "Outage time given back",
      "Hosted in India, DPDP-ready"
    ],
    "tags": [
      "Python",
      "Computer vision",
      "WebSocket",
      "Android"
    ],
    "link": "https://invigil.tech/",
    "repo": "https://github.com/Mpratyush54/Phone-Proctor",
    "category": "Backend",
    "source": "github",
    "sourceUrl": "https://github.com/Mpratyush54/Phone-Proctor",
    "featured": true,
    "architecture": {
      "title": "How Invigil Works",
      "steps": [
        {
          "icon": "💻",
          "label": "Laptop runs the exam",
          "description": "The exam page and webcam stream from the candidate’s laptop."
        },
        {
          "icon": "📱",
          "label": "Phone watches the desk",
          "description": "A paired Android phone streams the desk and room the webcam can’t see."
        },
        {
          "icon": "🚩",
          "label": "Servers raise flags",
          "description": "Checks in India flag events such as extra faces, with the clip attached."
        },
        {
          "icon": "🧑‍⚖️",
          "label": "Invigilators decide",
          "description": "A person reviews every flag from one console and clears or acts on it."
        }
      ]
    },
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "Webcam proctoring only sees a face. Universities running exams online could not see the desk or the room, and automated systems that punish candidates on their own are unfair.",
      "built": [
        "A paired Android phone that watches the desk and room beside the candidate’s laptop.",
        "Server checks, hosted in India, that raise flags with the video clip attached.",
        "One live console where invigilators see every candidate and clear or act on each flag.",
        "Outage handling that gives lost time back to the candidate.",
        "Written rules and thresholds, and data handling written for the DPDP Act, 2023."
      ],
      "outcome": "Live at invigil.tech for universities, schools and exam boards, with demos on request."
    }
  },
  {
    "_id": "5",
    "title": "Nexus — Shared Memory for AI Coding Agents",
    "product": true,
    "shortDescription": "One shared memory for every AI coding agent, so each chat starts from what the last one learned.",
    "fullDescription": "Nexus is my product for developers who use several AI coding agents. Each agent normally starts from nothing; with Nexus they share one memory, so the next chat starts from what the last one decided.\n\nNexus captures chats from the app, the terminal or the editor, strips secrets before anything is stored, and keeps one memory per project. Any agent can ask why a line changed, agents keep working in the background and ask before they act, and every change can be reviewed or undone. Projects can be shared with a team.\n\nIt ships as a Windows desktop app, with Mac in beta and a web version, on a Go backend.",
    "features": [
      "Works with Claude Code, Codex, Cursor and more",
      "One shared memory per project",
      "Secrets removed before storage",
      "Review or undo any change",
      "Team project sharing"
    ],
    "tags": [
      "Go",
      "Desktop app",
      "MCP",
      "Terraform"
    ],
    "link": "https://nexus.pratyushes.dev/",
    "repo": "https://github.com/Mpratyush54/nexus",
    "category": "Backend",
    "source": "github",
    "sourceUrl": "https://github.com/Mpratyush54/nexus",
    "featured": true,
    "architecture": {
      "title": "How Nexus Works",
      "steps": [
        {
          "icon": "💬",
          "label": "Capture",
          "description": "Chats from the app, terminal or editor flow into Nexus."
        },
        {
          "icon": "🧹",
          "label": "Clean",
          "description": "Secrets and private data are removed before anything is stored."
        },
        {
          "icon": "🧠",
          "label": "Remember",
          "description": "One memory per project records decisions and why lines changed."
        },
        {
          "icon": "↩️",
          "label": "Reuse and review",
          "description": "The next agent starts with context; every change can be reviewed or undone."
        }
      ]
    },
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "Developers now use several AI coding agents, and each one starts from nothing. Decisions get lost between chats, and nobody can tell why a line was changed.",
      "built": [
        "One app that works with Claude Code, Codex, Cursor, OpenCode, Gemini and Kimi.",
        "Capture from the app, the terminal or the editor, with secrets removed before anything is stored.",
        "One memory per project, so any agent can ask why a line changed.",
        "Background work that asks before acting, and every change can be reviewed or undone.",
        "Team sharing, a Windows desktop app, a Mac beta and a web version."
      ],
      "outcome": "Released at nexus.pratyushes.dev with a free plan and a live demo."
    }
  },
  {
    "_id": "6",
    "title": "ClassStream — Live Education Platform",
    "shortDescription": "A school platform with protected video lessons, live classes, notes and notifications.",
    "fullDescription": "ClassStream is a solo-built school platform: content delivery, live classes, notes, notifications, and admin workflows in one product.\n\nThe hard part is the secure streaming path — FFmpeg transcodes to 1080p/720p/480p, Bento4 packages MPEG-DASH with CENC ClearKey, and a two-step key API (/issue-key then /get-key) blocks offline key extraction. Node.js + Express (~45 REST endpoints) over MySQL + MongoDB; Angular PWA on the front; RTMP ingest via node-media-server for live sessions.",
    "features": [
      "DASH + ClearKey DRM",
      "RTMP live ingest",
      "Socket.IO chat",
      "Cross-device notes",
      "Role-based access",
      "PWA / offline shell"
    ],
    "tags": [
      "Angular",
      "Node.js",
      "TypeScript",
      "DRM",
      "Socket.io",
      "MySQL",
      "MongoDB"
    ],
    "link": "https://school.pratyushes.dev/",
    "frontendRepo": "https://github.com/Mpratyush54/classstream-frontend",
    "backendRepo": "https://github.com/Mpratyush54/classstream-backend",
    "category": "Web",
    "source": "github",
    "sourceUrl": "https://github.com/Mpratyush54/classstream-frontend",
    "featured": true,
    "languageStats": [
      {
        "name": "JavaScript",
        "percent": 48,
        "color": "#F7DF1E"
      },
      {
        "name": "CSS",
        "percent": 22,
        "color": "#563D7C"
      },
      {
        "name": "TypeScript",
        "percent": 8,
        "color": "#3178C6"
      },
      {
        "name": "HTML",
        "percent": 8,
        "color": "#E34C26"
      },
      {
        "name": "Python",
        "percent": 5,
        "color": "#3776AB"
      },
      {
        "name": "SCSS",
        "percent": 4,
        "color": "#C6538C"
      }
    ],
    "deployment": {
      "type": "Web Application",
      "platform": "Vercel (frontend) + self-hosted VPS (backend)",
      "url": "https://school.pratyushes.dev/",
      "details": "Angular PWA on Vercel. Node/Express on VPS with PM2. MySQL + MongoDB. Media pipeline with FFmpeg and Bento4.",
      "ciCd": "GitHub Actions for build and deploy on main."
    },
    "architecture": {
      "title": "How ClassStream Works",
      "steps": [
        {
          "icon": "🎬",
          "label": "Ingest & package",
          "description": "Uploads and RTMP live feeds are transcoded and packaged as encrypted DASH."
        },
        {
          "icon": "🔑",
          "label": "Two-step DRM keys",
          "description": "Short-lived dummy keys first; real ClearKey material only after session validation."
        },
        {
          "icon": "📡",
          "label": "Live interaction",
          "description": "Socket.IO carries chat and class events while students watch adaptive streams."
        },
        {
          "icon": "💾",
          "label": "Dual datastore",
          "description": "MySQL for relational school data; MongoDB for audits and streaming key logs."
        }
      ]
    },
    "techDetails": [
      {
        "title": "DASH + ClearKey DRM",
        "description": "Adaptive bitrate with per-session keys issued only to authenticated viewers.",
        "category": "Security",
        "tags": [
          "DRM",
          "DASH"
        ]
      },
      {
        "title": "Angular PWA",
        "description": "Standalone components, Signals, service worker caching for notes and shell.",
        "category": "UX",
        "tags": [
          "PWA",
          "Angular"
        ]
      }
    ],
    "status": {
      "phase": "Production",
      "since": "2023",
      "ciStatus": "Passing",
      "deploymentType": "Vercel"
    },
    "timeline": {
      "start": "Dec 2022",
      "end": "Active",
      "history": [
        {
          "phase": "Backend",
          "date": "Dec 2022",
          "completed": true
        },
        {
          "phase": "Frontend",
          "date": "Dec 2023",
          "completed": true
        },
        {
          "phase": "DRM streaming",
          "date": "2024",
          "completed": true
        },
        {
          "phase": "Ongoing improvements",
          "date": "Present",
          "completed": false
        }
      ]
    },
    "caseStudy": {
      "challenge": "A school needed to deliver recorded and live lessons online without its videos being downloaded and shared.",
      "built": [
        "Protected video streaming in three qualities, with keys issued only to signed-in students.",
        "Live classes with chat.",
        "Notes in text and PDF that follow students across devices.",
        "Separate teacher and student apps, with notifications and admin tools."
      ],
      "outcome": "In production since 2023, live at school.pratyushes.dev."
    }
  },
  {
    "_id": "7",
    "title": "Ambue — Pharma Reporting Platform",
    "client": "a pharmaceutical company",
    "shortDescription": "Field reporting and stock checks for a pharmaceutical sales team, in production for about a year.",
    "fullDescription": "Ambue is an industry client project: field reporting and inventory-oriented workflows for pharmaceutical teams.\n\nRole-based REST APIs on Node.js + Express + MySQL with JWT auth, Angular client, and AWS EC2 deployment. Related scanner/backend work lives in the Ambue monorepo for barcode-oriented flows.",
    "features": [
      "JWT RBAC (MR / Manager / Admin)",
      "Reporting APIs",
      "Angular client",
      "AWS EC2 production deploy",
      "Barcode / inventory extensions"
    ],
    "tags": [
      "Angular",
      "Node.js",
      "MySQL",
      "AWS",
      "JWT"
    ],
    "repo": "https://github.com/Mpratyush54/Ambue-pharmacutical-scanner-android-web-backend",
    "category": "Web",
    "source": "github",
    "sourceUrl": "https://github.com/Mpratyush54/Ambue-pharmacutical-scanner-android-web-backend",
    "featured": true,
    "languageStats": [
      {
        "name": "JavaScript",
        "percent": 67,
        "color": "#F7DF1E"
      },
      {
        "name": "CSS",
        "percent": 18,
        "color": "#563D7C"
      },
      {
        "name": "HTML",
        "percent": 9,
        "color": "#E34C26"
      },
      {
        "name": "TypeScript",
        "percent": 4,
        "color": "#3178C6"
      }
    ],
    "deployment": {
      "type": "Web + Android companion",
      "platform": "AWS EC2 + APK",
      "url": "",
      "details": "Production EC2 deploy for ~1 year; scanner APK for field flows.",
      "ciCd": "Manual releases."
    },
    "architecture": {
      "title": "How Ambue Works",
      "steps": [
        {
          "icon": "🔐",
          "label": "Role login",
          "description": "JWT carries MR / Manager / Admin claims into API middleware."
        },
        {
          "icon": "📝",
          "label": "Field reports",
          "description": "Reps submit structured reports; managers review and escalate."
        },
        {
          "icon": "📷",
          "label": "Optional scan path",
          "description": "Barcode flows verify product batches and update inventory counts."
        },
        {
          "icon": "☁️",
          "label": "AWS hosting",
          "description": "Node API and static Angular assets on EC2 behind Nginx."
        }
      ]
    },
    "techDetails": [
      {
        "title": "RBAC-first API design",
        "description": "Every reporting route is gated by role — field vs management surfaces stay separated.",
        "category": "Security",
        "tags": [
          "JWT",
          "RBAC"
        ]
      }
    ],
    "status": {
      "phase": "Archived",
      "since": "2023-12",
      "ciStatus": "Not Configured"
    },
    "timeline": {
      "start": "Dec 2023",
      "end": "2024",
      "history": [
        {
          "phase": "API + Angular",
          "date": "2023–2024",
          "completed": true
        },
        {
          "phase": "EC2 production",
          "date": "2024",
          "completed": true
        },
        {
          "phase": "Scanner extensions",
          "date": "2024–2025",
          "completed": true
        }
      ]
    },
    "caseStudy": {
      "challenge": "A pharmaceutical company’s field representatives reported visits and stock informally, so managers could not review or act on them quickly.",
      "built": [
        "Structured field reports for representatives, with manager review and escalation.",
        "Separate access for representatives, managers and admins.",
        "Barcode scanning to check product batches and update stock.",
        "Hosting on AWS."
      ],
      "outcome": "Ran in production for about a year."
    }
  },
  {
    "_id": "8",
    "title": "Dive Into Self — Online Therapy Practice Website",
    "client": "Dive Into Self",
    "shortDescription": "Website for an online therapy practice, with services and free discovery-call booking.",
    "fullDescription": "Dive Into Self offers online therapy, corporate employee-assistance programmes, psychiatric care and support groups for young adults in India.\n\nI worked on the practice's website: service pages for each offering, a free discovery-call booking flow, and search-focused pages so people looking for therapy online can find it.",
    "features": [
      "Service pages",
      "Discovery-call booking",
      "Search-focused pages"
    ],
    "tags": [
      "Next.js",
      "MongoDB"
    ],
    "link": "https://www.diveintoself.in/",
    "category": "Web",
    "source": "manual",
    "sourceUrl": "https://www.diveintoself.in/",
    "featured": false,
    "status": {
      "phase": "Production",
      "since": "2026"
    },
    "caseStudy": {
      "challenge": "An online therapy practice for young adults needed people searching for help to find it, understand its services and book a first call.",
      "built": [
        "Pages for online therapy, corporate programmes, psychiatric care and support groups.",
        "A free discovery-call booking flow.",
        "Pages written and structured for search."
      ],
      "outcome": "Live at diveintoself.in."
    }
  }
];
