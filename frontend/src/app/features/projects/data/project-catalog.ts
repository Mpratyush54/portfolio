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

// Mirrors backend/data/projects.js (shown when the API is unreachable).
export const FALLBACK_PROJECTS: Project[] = [
  {
    "_id": "1",
    "title": "OvieraCore — Attendance, Payroll and Invoicing for Small Businesses",
    "client": "OvieraCore",
    "shortDescription": "One workspace instead of five spreadsheets: clock-ins, leave approvals, monthly payroll with payslips, and invoices for small and growing businesses in India.",
    "fullDescription": "OvieraCore needed a single product its customers could run their month in: who came in, who is on leave, what everyone is paid, and which invoices are still open. Before, that lived in separate spreadsheets that never agreed with each other.",
    "features": [
      "Attendance and leave approvals",
      "Payroll runs and payslips",
      "Invoices and payments",
      "Projects, time tracking and CRM"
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
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "2",
    "title": "Pure Path Lab — Pathology Lab Website, Gonda",
    "client": "Pure Path Lab, Gonda",
    "shortDescription": "Patients find their test reports on their phone, check what a test costs and book a visit, instead of calling or coming back to the lab.",
    "fullDescription": "Pure Path Lab is a pathology and imaging lab beside the District Hospital in Gonda. Patients used to call or come back in person to ask whether a report was ready and what a test would cost.",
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
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "3",
    "title": "CAPS Automation — Operations Portal",
    "client": "CAPS, Christ University (Kengeri campus)",
    "shortDescription": "Official CAPS ops stack: events, certificates, RAG reports, worklogs, Google sync, Kubernetes, and a role-aware remote MCP. Live at worklog.capskengeri.com.",
    "fullDescription": "CAPS Automation is the operations system for Centre for Academic and Professional Support at CHRIST University, Kengeri — not a single events form.",
    "features": [
      "Events, custom forms and registration workers",
      "Certificate templates and public verify",
      "Weekly, period, session and RAG reports",
      "Worklogs, MOMs, inventory and bookings"
    ],
    "tags": [
      "React",
      "Node.js",
      "MongoDB",
      "Redis",
      "MCP"
    ],
    "link": "https://worklog.capskengeri.com/",
    "category": "Web",
    "source": "gitlab",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "4",
    "title": "Cairn — Run Your Apps on Your Own Servers",
    "product": true,
    "shortDescription": "Turns your own Ubuntu servers into a developer platform: deploy from Git, get databases, secrets, monitoring and failover, without stitching tools together.",
    "fullDescription": "Cairn is my product for teams that want the convenience of a hosted platform but need to run on their own servers.",
    "features": [
      "Deploy from Git with rollback",
      "Databases and storage with backups",
      "Monitoring, alerts and status pages",
      "Failover across three servers"
    ],
    "tags": [
      "Go",
      "Kubernetes",
      "k3s",
      "Argo CD",
      "PostgreSQL"
    ],
    "link": "https://cairnpaas.dev/",
    "category": "DevOps",
    "source": "github",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "5",
    "title": "Invigil — Online Exam Proctoring",
    "product": true,
    "shortDescription": "Supervises online exams through the candidate’s laptop and a paired Android phone that watches the desk. Checks raise flags; invigilators review the evidence and decide.",
    "fullDescription": "Invigil is my proctoring product for universities, schools and exam boards running supervised exams online. A webcam only sees a face; Invigil adds a paired Android phone propped beside the laptop that watches the desk and the room.",
    "features": [
      "Laptop plus paired phone desk view",
      "Flags with video evidence",
      "One live console for invigilators",
      "Outage time given back"
    ],
    "tags": [
      "Python",
      "Computer vision",
      "WebSocket",
      "Android"
    ],
    "link": "https://invigil.tech/",
    "category": "Backend",
    "source": "github",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "6",
    "title": "Nexus — Shared Memory for AI Coding Agents",
    "product": true,
    "shortDescription": "A desktop app and cloud server that gives Claude Code, Codex, Cursor and other coding agents one shared memory and one chat, with every change reviewable.",
    "fullDescription": "Nexus is my product for developers who use several AI coding agents. Each agent normally starts from nothing; with Nexus they share one memory, so the next chat starts from what the last one decided.",
    "features": [
      "Works with Claude Code, Codex, Cursor and more",
      "One shared memory per project",
      "Secrets removed before storage",
      "Review or undo any change"
    ],
    "tags": [
      "Go",
      "Desktop app",
      "MCP",
      "Terraform"
    ],
    "link": "https://nexus.pratyushes.dev/",
    "category": "Backend",
    "source": "github",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "7",
    "title": "ClassStream — Live Education Platform",
    "shortDescription": "Production LMS with DRM-protected DASH video, RTMP live ingest, Socket.IO chat, and an Angular PWA — live at school.pratyushes.dev.",
    "fullDescription": "ClassStream is a solo-built school platform: content delivery, live classes, notes, notifications, and admin workflows in one product.",
    "features": [
      "DASH + ClearKey DRM",
      "RTMP live ingest",
      "Socket.IO chat",
      "Cross-device notes"
    ],
    "tags": [
      "Angular",
      "Node.js",
      "TypeScript",
      "DRM",
      "Socket.io"
    ],
    "link": "https://school.pratyushes.dev/",
    "category": "Web",
    "source": "github",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "8",
    "title": "CAPS Kengeri — Club Website",
    "client": "CAPS, Christ University (Kengeri campus)",
    "shortDescription": "Official CAPS club site with SEO, 3-tier publishing RBAC, and content moderation — live at capskengeri.com.",
    "fullDescription": "Public face of CAPS at CHRIST University, Kengeri: events, team, and club information with an admin publishing workflow.",
    "features": [
      "SEO + structured data",
      "3-tier content RBAC",
      "Blocked-words moderation",
      "Event & team pages"
    ],
    "tags": [
      "React",
      "TypeScript",
      "SEO",
      "RBAC"
    ],
    "link": "https://capskengeri.com/",
    "category": "Web",
    "source": "gitlab",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "9",
    "title": "PathFinder — AI Career Guidance",
    "client": "OPT, CAPS Kengeri",
    "shortDescription": "Three GPT-4o-mini engines (Vision, Ikigai, task-match) with strict JSON schemas on React/TypeScript + Node + Supabase.",
    "fullDescription": "Vision-You helps students explore careers through three structured LLM pipelines: a Vision identity summary, an Ikigai analysis, and task-based career matching (including India vs abroad scope).",
    "features": [
      "Vision summary engine",
      "Ikigai assessment",
      "Task-based career match",
      "Strict JSON output validation"
    ],
    "tags": [
      "React",
      "TypeScript",
      "OpenAI",
      "Supabase",
      "TailwindCSS"
    ],
    "link": "https://path-finder-ten-xi.vercel.app",
    "category": "Web",
    "source": "github",
    "status": {
      "phase": "Development"
    }
  },
  {
    "_id": "10",
    "title": "Ambue — Pharma Reporting Platform",
    "shortDescription": "Angular + Node/Express + MySQL pharmaceutical reporting with JWT RBAC (MR / Manager / Admin) — ran ~1 year in production on AWS EC2.",
    "fullDescription": "Ambue is an industry client project: field reporting and inventory-oriented workflows for pharmaceutical teams.",
    "features": [
      "JWT RBAC (MR / Manager / Admin)",
      "Reporting APIs",
      "Angular client",
      "AWS EC2 production deploy"
    ],
    "tags": [
      "Angular",
      "Node.js",
      "MySQL",
      "AWS",
      "JWT"
    ],
    "category": "Web",
    "source": "github",
    "status": {
      "phase": "Production"
    }
  },
  {
    "_id": "11",
    "title": "Dive Into Self — Online Therapy Practice Website",
    "client": "Dive Into Self",
    "shortDescription": "Website for an online therapy practice: services, therapist discovery and free discovery-call booking for young adults in India.",
    "fullDescription": "Dive Into Self offers online therapy, corporate employee-assistance programmes, psychiatric care and support groups for young adults in India.",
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
    "status": {
      "phase": "Production"
    }
  }
];
