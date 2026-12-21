import { LuArrowUp } from "react-icons/lu";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../../data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed &amp; built with React.
        </p>
        <div className={styles.actions}>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={17} />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn size={17} />
          </a>
          <a href="#top" className={styles.top}>
            Back to top <LuArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
