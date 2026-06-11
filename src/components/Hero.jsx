import styles from './Hero.module.css'

export default function Hero({ hero }) {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.hero}>
        <img
          src="./avatar.jpg"
          alt="Lucas Rocha"
          className={styles.avatar}
        />

        <div className={styles.text}>
          <h1>{hero.name}</h1>
          <div className={styles.role}>
            <span className={styles.dot} />
            <span>{hero.status}</span>
          </div>
          <p>{hero.bio}</p>
          <div className={styles.badges}>
            {hero.badges.map((b) => (
              <span key={b} className={styles.badge}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
