import { LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import { projects } from "../../data/projects";
import { profile } from "../../data/profile";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Side projects"
          title="Things I've built along the way"
          description="Personal and academic projects from my journey: from first HTML pages to full-stack MERN apps."
        />

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <Reveal as="article" key={project.title} delay={(i % 3) * 0.08} className={styles.card}>
              <div className={styles.media}>
                <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" width="1000" height="500" />
              </div>
              <div className={styles.body}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.more}>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <FaGithub size={17} /> More on GitHub <LuArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
