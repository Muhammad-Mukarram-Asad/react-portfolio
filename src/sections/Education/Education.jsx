import { LuAward, LuGraduationCap } from "react-icons/lu";
import { certifications, education } from "../../data/education";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader index="05" eyebrow="Education" title="Education & certifications" />

        <div className={styles.grid}>
          <Reveal className={styles.card}>
            <span className={styles.icon}>
              <LuGraduationCap size={22} />
            </span>
            <p className={`mono ${styles.period}`}>{education.period}</p>
            <h3>{education.degree}</h3>
            <p className={styles.school}>{education.school}</p>
          </Reveal>

          <Reveal delay={0.08} className={styles.card}>
            <span className={styles.icon}>
              <LuAward size={22} />
            </span>
            <ul className={styles.certs}>
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <div>
                    <h3>{cert.title}</h3>
                    <p>{cert.issuer}</p>
                  </div>
                  <span className="mono">{cert.year}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
