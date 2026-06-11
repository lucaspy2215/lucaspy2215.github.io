import styles from './Timeline.module.css'

// Reusable for both Experience and Education sections
export default function Timeline({ id, label, items }) {
  return (
    <section id={id}>
      <div className="section-label">{label}</div>
      <div className={styles.timeline}>
        {items.map((item) => (
          <div key={item.title} className={styles.item}>
            <p className={styles.title}>{item.title}</p>
            <p className={styles.sub}>{item.sub}</p>
            <p className={styles.date}>{item.date}</p>
            <p className={styles.desc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
