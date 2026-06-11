import styles from './Skills.module.css'

export default function Skills({ skills }) {
  return (
    <section id="skills">
      <div className="section-label">{skills.label}</div>
      <div className={styles.grid}>
        {skills.rows.map((row) => (
          <div key={row.cat} className={styles.row}>
            <span className={styles.cat}>{row.cat}</span>
            <div className={styles.tags}>
              {row.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
