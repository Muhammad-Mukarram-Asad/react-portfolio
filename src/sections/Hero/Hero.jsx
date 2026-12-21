import { m } from "motion/react";
import { LuArrowRight, LuDownload, LuMail, LuMapPin } from "react-icons/lu";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile, stats } from "../../data/profile";
import CountUp from "../../components/CountUp/CountUp";
import styles from "./Hero.module.css";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const socials = [
  { href: profile.socials.github, label: "GitHub", icon: FaGithub },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: `mailto:${profile.email}`, label: "Email", icon: LuMail },
];

const S = ({ children }) => <span className={styles.str}>"{children}"</span>;
const K = ({ children }) => <span className={styles.key}>{children}</span>;
const P = ({ children }) => <span className={styles.punct}>{children}</span>;

const codeLines = [
    <>
      <span className={styles.kw}>const</span> developer <P>=</P> <P>{"{"}</P>
    </>,
    <>
      {"  "}<K>name</K><P>:</P> <S>Mukarram Asad</S><P>,</P>
    </>,
    <>
      {"  "}<K>role</K><P>:</P> <S>Full Stack Developer</S><P>,</P>
    </>,
    <>
      {"  "}<K>focus</K><P>:</P> <S>Frontend</S><P>,</P>
    </>,
    <>
      {"  "}<K>experience</K><P>:</P> <span className={styles.num}>3</span><P>,</P> <span className={styles.comment}>// years</span>
    </>,
    <>
      {"  "}<K>stack</K><P>: [</P><S>React</S><P>,</P> <S>Next.js</S><P>,</P> <S>TypeScript</S><P>,</P>
    </>,
    <>
      {"          "}<S>Node.js</S><P>,</P> <S>FastAPI</S><P>],</P>
    </>,
    <>
      {"  "}<K>builds</K><P>: [</P><S>fintech</S><P>,</P> <S>computer vision</S><P>],</P>
    </>,
    <>
      {"  "}<K>basedIn</K><P>:</P> <S>Karachi, PK</S><P>,</P>
    </>,
    <>
      <P>{"};"}</P>
    </>,
];

function CodeCard() {
  return (
    <div className={styles.code} aria-hidden="true">
      <div className={styles.codeBar}>
        <span />
        <span />
        <span />
        <p className="mono">developer.ts</p>
      </div>
      <pre className={styles.codeBody}>
        {codeLines.map((line, i) => (
          <div key={i} className={styles.line}>
            <span className={styles.lineNo}>{i + 1}</span>
            <code>{line}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <m.div className={styles.content} variants={container} initial="hidden" animate="visible">
          <m.p variants={item} className={styles.badge}>
            <span className={styles.pulse} />
            Currently building at {profile.currently}
          </m.p>

          <m.h1 variants={item} className={styles.title}>
            Hi, I'm {profile.shortName}.
            <span>
              I build fast, reliable interfaces for fintech &amp; computer&nbsp;vision products.
            </span>
          </m.h1>

          <m.p variants={item} className={styles.summary}>
            {profile.role} ({profile.focus.toLowerCase()}) with 3+ years shipping production SaaS in React.js,
            Next.js and TypeScript, plus hands-on Node.js, Express.js and FastAPI for real-time features, API
            integration and Dockerized deployments.
          </m.p>

          <m.div variants={item} className={styles.ctas}>
            <a href="#work" className="btn btn-primary">
              View my work <LuArrowRight size={16} />
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              Download resume <LuDownload size={16} />
            </a>
          </m.div>

          <m.div variants={item} className={styles.meta}>
            <span className={styles.location}>
              <LuMapPin size={15} /> {profile.location}
            </span>
            <span className={styles.divider} />
            <ul className={styles.socials}>
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}>
                    <Icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        </m.div>

        <m.div
          className={styles.visual}
          initial={{ opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <CodeCard />
        </m.div>
      </div>

      <div className="container">
        <m.ul
          className={styles.stats}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>
                {stat.prefix}
                <CountUp to={stat.value} />
                {stat.suffix}
              </strong>
              <span className={styles.statLabel}>{stat.label}</span>
            </li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}
