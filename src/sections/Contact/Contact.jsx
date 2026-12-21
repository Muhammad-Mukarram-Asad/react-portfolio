import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { LuCheck, LuCircleAlert, LuCopy, LuLoaderCircle, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../../data/profile";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./Contact.module.css";

const FORM_ENDPOINT = "https://formspree.io/f/mbjnzzno";

const channels = [
  { icon: LuPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: FaLinkedinIn, label: "LinkedIn", value: "in/mukarram-asad", href: profile.socials.linkedin },
  { icon: FaGithub, label: "GitHub", value: "Muhammad-Mukarram-Asad", href: profile.socials.github },
  { icon: LuMapPin, label: "Location", value: profile.location },
];

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setForm(initialForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a role, a project, or just want to talk frontend? My inbox is always open."
        />

        <div className={styles.grid}>
          <Reveal className={styles.info}>
            <div className={styles.emailCard}>
              <p>Prefer email?</p>
              <a href={`mailto:${profile.email}`} className={styles.email}>
                {profile.email}
              </a>
              <button type="button" onClick={copyEmail} className={styles.copy} aria-live="polite">
                {copied ? <LuCheck size={15} /> : <LuCopy size={15} />}
                {copied ? "Copied!" : "Copy address"}
              </button>
            </div>

            <ul className={styles.channels}>
              {channels.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className={styles.channelIcon}>
                      <Icon size={17} />
                    </span>
                    <span className={styles.channelText}>
                      <small>{label}</small>
                      {value}
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={styles.channel}>
                        {content}
                      </a>
                    ) : (
                      <div className={styles.channel}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form className={styles.form} onSubmit={onSubmit}>
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" autoComplete="name" required value={form.name} onChange={onChange} placeholder="Your name" />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} placeholder="you@company.com" />
              </div>
              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={6} required value={form.message} onChange={onChange} placeholder="Tell me about the role or project…" />
              </div>

              <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    Sending <LuLoaderCircle size={16} className={styles.spin} />
                  </>
                ) : (
                  <>
                    Send message <LuSend size={16} />
                  </>
                )}
              </button>

              <AnimatePresence>
                {(status === "success" || status === "error") && (
                  <m.p
                    role="status"
                    className={`${styles.status} ${status === "success" ? styles.success : styles.error}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {status === "success" ? <LuCheck size={16} /> : <LuCircleAlert size={16} />}
                    {status === "success"
                      ? "Thanks! Your message is on its way. I'll get back to you soon."
                      : "Something went wrong. Please try again or email me directly."}
                  </m.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
