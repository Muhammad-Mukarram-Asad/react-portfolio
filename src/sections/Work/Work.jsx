import { featuredWork } from "../../data/work";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader
          index="01"
          eyebrow="Selected work"
          title="Production products I've built and led"
          description="Client and in-house products running in production: what they do, what I owned, and the impact."
        />

        <div className={styles.grid}>
          {featuredWork.map((work, i) => {
            const Icon = work.icon;
            return (
              <Reveal as="article" key={work.title} delay={i * 0.08} className={`${styles.card} ${i === 0 ? styles.featured : ""}`}>
                <div className={styles.top}>
                  <span className={styles.icon}>
                    <Icon size={22} />
                  </span>
                  <span className={`mono ${styles.year}`}>{work.year}</span>
                </div>

                <p className={styles.type}>
                  {work.type} <span>·</span> {work.client}
                </p>
                <h3 className={styles.title}>{work.title}</h3>
                <p className={styles.summary}>{work.summary}</p>

                <dl className={styles.highlights}>
                  {work.highlights.map((h) => (
                    <div key={h.label}>
                      <dt>{h.value}</dt>
                      <dd>{h.label}</dd>
                    </div>
                  ))}
                </dl>

                <ul className={`tags ${styles.stack}`}>
                  {work.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
