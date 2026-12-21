import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { LuMapPin } from "react-icons/lu";
import { experience } from "../../data/experience";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Experience.module.css";

export default function Experience() {
  const [activeId, setActiveId] = useState(experience[0].id);
  const tabRefs = useRef([]);
  const job = experience.find((e) => e.id === activeId);

  const onKeyDown = (e, index) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + experience.length) % experience.length;
    setActiveId(experience[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Where I've worked"
          description="From intern to project lead at Hysab Kytab, shipping fintech and computer-vision products for banks and enterprise clients."
        />

        <Reveal className={styles.layout}>
          <div className={styles.tabs} role="tablist" aria-label="Roles" aria-orientation="vertical">
            {experience.map((item, i) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="experience-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`${styles.tab} ${selected ? styles.tabActive : ""}`}
                  onClick={(e) => {
                    setActiveId(item.id);
                    e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                  }}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  {selected && (
                    <m.span layoutId="experience-indicator" className={styles.indicator} transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                  <span className={styles.tabRole}>{item.role}</span>
                  <span className={styles.tabOrg}>{item.org}</span>
                  <span className={`mono ${styles.tabPeriod}`}>{item.period}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.panelWrap}>
            <AnimatePresence mode="wait" initial={false}>
              <m.article
                key={job.id}
                id="experience-panel"
                role="tabpanel"
                aria-labelledby={`tab-${job.id}`}
                className={styles.panel}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <header className={styles.panelHeader}>
                  <h3>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  <p className={styles.meta}>
                    <span className="mono">{job.period}</span>
                    <span className={styles.dot} />
                    <span className={styles.location}>
                      <LuMapPin size={14} /> {job.location}
                    </span>
                  </p>
                </header>

                {job.context && <p className={styles.context}>{job.context}</p>}

                {job.groups.map((group, gi) => (
                  <div key={gi} className={styles.group}>
                    {group.title && <h4>{group.title}</h4>}
                    <ul className={styles.bullets}>
                      {group.items.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <ul className={`tags ${styles.stack}`}>
                  {job.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </m.article>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
