import Reveal from "../Reveal/Reveal";
import styles from "./SectionHeader.module.css";

export default function SectionHeader({ index, eyebrow, title, description }) {
  return (
    <Reveal className={styles.header}>
      <p className={styles.eyebrow}>
        <span>{index}</span>
        {eyebrow}
      </p>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </Reveal>
  );
}
