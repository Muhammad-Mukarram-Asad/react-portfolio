import { LuShieldCheck, LuWallet, LuScanFace } from "react-icons/lu";

export const featuredWork = [
  {
    title: "OmniVision CV Security Monitoring",
    type: "Project Lead · Sole Frontend",
    client: "Enterprise textile manufacturer",
    year: "2026",
    icon: LuShieldCheck,
    summary:
      "A real-time computer-vision security dashboard. Detection events stream from FastAPI over Server-Sent Events, with role-based access, analytics, and incident reporting.",
    highlights: [
      { value: "280+", label: "cameras streaming" },
      { value: "300+", label: "alerts / day" },
      { value: "6 wks", label: "to production" },
    ],
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Recharts", "SSE", "FastAPI", "Docker"],
  },
  {
    title: "Hysab Kytab PFM White-Label",
    type: "Frontend",
    client: "Partner banks",
    year: "2024 – Present",
    icon: LuWallet,
    summary:
      "A personal finance management module embedded in partner banks' mobile apps. Live with an international bank and nearing launch with a Pakistani bank.",
    highlights: [
      { value: "2", label: "bank deployments" },
      { value: "30–40%", label: "faster rendering" },
      { value: "~20", label: "bugs fixed / sprint" },
    ],
    stack: ["React.js", "Next.js", "REST APIs", "Figma"],
  },
  {
    title: "OmniVision Attendance",
    type: "Frontend",
    client: "Facial recognition",
    year: "2026 – Present",
    icon: LuScanFace,
    summary:
      "A facial-recognition attendance management system integrated with a FastAPI backend and AI face-detection services, including stranger detection.",
    highlights: [
      { value: "AI", label: "face detection" },
      { value: "pnpm", label: "reproducible builds" },
    ],
    stack: ["Next.js", "TypeScript", "FastAPI"],
  },
];
