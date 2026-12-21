import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiRedux,
  SiReactquery, SiPwa, SiNodedotjs, SiExpress, SiFastapi, SiMongodb, SiMysql, SiDocker, SiGit,
  SiGithub, SiGitlab, SiCursor, SiClaude, SiClickup,
} from "react-icons/si";
import { LuChartLine, LuRadio, LuMonitorSmartphone, LuWorkflow, LuUsers, LuListChecks, LuCalendarRange, LuPlane, LuPlug } from "react-icons/lu";

export const skillGroups = [
  {
    title: "Frontend",
    wide: true,
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js (App Router, SSR/SSG)", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Recharts", icon: LuChartLine },
      { name: "Responsive Web Design", icon: LuMonitorSmartphone },
      { name: "PWA", icon: SiPwa },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "FastAPI", icon: SiFastapi },
      { name: "RESTful APIs", icon: LuPlug },
      { name: "Server-Sent Events", icon: LuRadio },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "GitLab", icon: SiGitlab },
      { name: "Cursor", icon: SiCursor },
      { name: "Claude Code", icon: SiClaude },
    ],
  },
  {
    title: "Project Management",
    skills: [
      { name: "Agile / Scrum", icon: LuWorkflow },
      { name: "Sprint Planning", icon: LuCalendarRange },
      { name: "Task Scoping", icon: LuListChecks },
      { name: "Stakeholder Communication", icon: LuUsers },
      { name: "Plane", icon: LuPlane },
      { name: "ClickUp", icon: SiClickup },
    ],
  },
];

export const marquee = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Redux Toolkit", icon: SiRedux },
  { name: "TanStack Query", icon: SiReactquery },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "FastAPI", icon: SiFastapi },
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Docker", icon: SiDocker },
  { name: "Git", icon: SiGit },
];
