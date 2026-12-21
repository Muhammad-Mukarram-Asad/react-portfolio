# Mukarram Asad — Portfolio

Personal portfolio of **M. Mukarram Asad**, Full Stack Developer (frontend-focused).

**[Live site](https://mukarram-portfolio.netlify.app/)**

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Motion](https://motion.dev) for animations (lazy-loaded, respects reduced-motion)
- [React Icons](https://react-icons.github.io/react-icons/) (Lucide, Simple Icons, Font Awesome 6)
- CSS Modules with design tokens for light/dark themes
- Self-hosted [Geist](https://vercel.com/font) fonts via Fontsource
- [Formspree](https://formspree.io) for the contact form

## Features

- Light/dark theme that follows the system by default, remembers your choice, and never flashes on reload
- Animated hero, stat counters, tech marquee and scroll reveals
- Selected work, experience tabs, skills, side projects, education and contact form
- Fully responsive, keyboard accessible and optimized (WebP images, lazy loading, tree-shaken icons)

## Getting started

Requires Node.js 20.19+ (22 recommended, see `.nvmrc`).

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into ./build
npm run preview   # preview the production build
```

## Project structure

```
public/                 static files (favicon, manifest, resume PDF)
src/
  data/                 all portfolio content — edit these to update the site
    profile.js          name, contact info, socials, hero stats, nav links
    experience.js       work history
    work.js             selected production work
    projects.js         side projects
    skills.js           skill groups and marquee
    education.js        degree and certifications
  sections/             one folder per page section (e.g. Hero/Hero.jsx + Hero.module.css)
  components/           one folder per shared UI piece (Navbar, Footer, ThemeToggle, ...)
  hooks/                useTheme, useActiveSection
  styles/global.css     theme tokens, resets and shared utility classes
  assets/projects/      project screenshots
```

To update content, edit the files in `src/data/`. To replace the resume, overwrite `public/Mukarram-Asad-Resume.pdf`.

## Deployment

Deployed on Netlify. Build settings live in `netlify.toml` (`npm run build`, publish `build/`, Node 22).

## Contact

- Email: [mukarramasad89@gmail.com](mailto:mukarramasad89@gmail.com)
- LinkedIn: [in/mukarram-asad](https://www.linkedin.com/in/mukarram-asad)
- GitHub: [Muhammad-Mukarram-Asad](https://github.com/Muhammad-Mukarram-Asad)
