import { skillGroups } from "../../data/skills";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Skills"
          title="Tools I use to ship"
          description="Frontend is my home base. I work across the API, data and deployment layers to get features into production."
        />

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06} className={`${styles.card} ${group.wide ? styles.wide : ""}`}>
              <h3 className={styles.title}>
                {group.title}
                <span className="mono">{String(group.skills.length).padStart(2, "0")}</span>
              </h3>
              <ul className={styles.list}>
                {group.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className={styles.skill}>
                    <Icon size={16} aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
