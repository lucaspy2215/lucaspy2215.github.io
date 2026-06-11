import { socialLinks } from '../data/content'
import styles from './Contact.module.css'

export default function Contact({ contact }) {
  return (
    <section id="contact">
      <div className="section-label">{contact.label}</div>
      <div className={styles.links}>
        {socialLinks.map((s) => (
          <a
            key={s.label}
            className={styles.link}
            href={s.url}
            target="_blank"
            rel="noreferrer"
          >
            <i className={`ti ${s.icon}`} aria-hidden="true" />
            {s.label}
          </a>
        ))}
      </div>
    </section>
  )
}
