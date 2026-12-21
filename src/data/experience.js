export const experience = [
  {
    id: "hk-fullstack",
    org: "Hysab Kytab",
    role: "Full Stack Developer (Frontend-Focused)",
    company: "Hysab Kytab (Jaffer Business Systems)",
    location: "Karachi",
    period: "03/2024 – Present",
    context:
      "Hysab Kytab PFM White-Label: a personal finance management module embedded in partner banks' mobile apps; live with an international bank and nearing launch with a Pakistani bank.",
    groups: [
      {
        items: [
          "Built the frontend for two bank deployments of the PFM white-label, converting Figma designs into responsive, pixel-accurate React.js and Next.js screens",
          "Improved load and rendering performance by 30–40% by profiling and refactoring the most resource-intensive React.js components",
          "Integrated RESTful APIs across both bank deployments, partnering with backend and QA engineers to isolate and fix frontend–API defects faster",
          "Resolved ~20 UI and integration bugs and merged 5–6 peer-reviewed pull requests per two-week sprint within a 5-person Agile team, keeping bank releases stable",
        ],
      },
    ],
    stack: ["React.js", "Next.js", "REST APIs", "Figma", "Agile"],
  },
  {
    id: "omnivision-security",
    org: "OmniVision Security",
    role: "Project Lead & Sole Frontend Developer",
    company: "OmniVision CV Security Monitoring · Hysab Kytab",
    location: "Karachi",
    period: "2026",
    context: "Client: Enterprise Textile Manufacturer",
    groups: [
      {
        title: "Project Management",
        items: [
          "Delivered OmniVision to production on schedule within a 6-week timeline by owning end-to-end project management across frontend, FastAPI backend, and AI/computer vision model teams of 6 engineers",
          "Planned sprints, scoped features into tasks, and tracked progress in Plane, achieving 80% on-time task completion across 6 weekly sprints",
          "Translated client stakeholder requirements into prioritized deliverables through weekly client syncs, keeping delivery scope stable through go-live",
          "Enabled parallel multi-client deployments by introducing a per-client development and production branching strategy, eliminating force-push release conflicts",
        ],
      },
      {
        title: "Engineering",
        items: [
          "Built real-time alert delivery with Server-Sent Events (SSE), streaming camera-based detection events from FastAPI to the dashboard in near real time across 280+ cameras",
          "Implemented role-based access control (RBAC) for 4 user roles, ensuring each role sees and acts only on alerts within its permissions",
          "Designed an analytics dashboard with time-range filters and Recharts trend charts, giving security teams visibility into 300+ alerts per day",
          "Developed Historical Alerts, CSV Export Reports, and FIR/DIR incident reporting modules, giving teams one place to review, export, and report incidents",
          "Built a token-based user invitation and onboarding flow spanning Next.js and FastAPI, replacing manual account creation with self-serve onboarding",
          "Debugged production issues across a Dockerized FastAPI stack, including Kafka alert-payload failures, Alembic migration errors, and an HTTP redirect issue behind Cloudflare and Nginx",
          "Used AI-assisted development (Cursor, Claude Code) to meet the 6-week deadline while owning Docker-based deployments",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Recharts", "FastAPI", "Docker"],
  },
  {
    id: "omnivision-attendance",
    org: "OmniVision Attendance",
    role: "Frontend Developer",
    company: "OmniVision Attendance (Facial Recognition) · Hysab Kytab",
    location: "Karachi",
    period: "2026 – Present",
    groups: [
      {
        items: [
          "Building the frontend for a facial-recognition attendance management system, integrating with a FastAPI backend and AI face-detection services that include stranger detection",
          "Migrated the frontend from npm to pnpm with a pinned package-manager version, giving the team consistent, reproducible builds",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "pnpm"],
  },
  {
    id: "hk-intern-mto",
    org: "Hysab Kytab",
    role: "Frontend Developer (Internship → MTO)",
    company: "Hysab Kytab (Jaffer Business Systems)",
    location: "Karachi",
    period: "02/2023 – 02/2024",
    groups: [
      {
        items: [
          "Earned conversion from intern to MTO to a permanent role within 13 months by shipping production React.js code and applying structured code review feedback",
          "Debugged and fixed critical production issues ahead of a major release, contributing to a more stable launch",
        ],
      },
    ],
    stack: ["React.js", "CSS Modules", "PWA"],
  },
  {
    id: "sparks",
    org: "The Sparks Foundation",
    role: "Web & App Development Intern",
    company: "The Sparks Foundation",
    location: "Remote",
    period: "02/2023 – 03/2023",
    groups: [
      {
        items: [
          "Built a peer-to-peer money transfer app from scratch with JavaScript and Firebase, implementing user balance tracking and transaction logic",
        ],
      },
    ],
    stack: ["JavaScript", "Firebase"],
  },
];
