import { marquee } from "../../data/skills";
import styles from "./TechMarquee.module.css";

export default function TechMarquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className={styles.marquee} aria-label="Technologies I work with">
      <ul className={styles.track}>
        {items.map(({ name, icon: Icon }, i) => (
          <li key={i} aria-hidden={i >= marquee.length}>
            <Icon size={20} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
