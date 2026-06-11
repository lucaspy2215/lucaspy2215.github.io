import styles from './Navbar.module.css'

export default function Navbar({ nav, lang, theme, onToggleLang, onToggleTheme }) {
  const links = [
    { key: 'about',    href: '#about' },
    { key: 'skills',   href: '#skills' },
    { key: 'projects', href: '#projects' },
    { key: 'exp',      href: '#experience' },
    { key: 'edu',      href: '#education' },
    { key: 'contact',  href: '#contact' },
  ]
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>
        <span className={styles.logoDot} />
        Lucas Rocha
      </span>
      <div className={styles.links}>
        {links.map(({ key, href }) => (
          <a key={key} href={href}>{nav[key]}</a>
        ))}
      </div>
      <div className={styles.controls}>
        <button className={styles.ctrlBtn} onClick={onToggleLang}>
          <i className="ti ti-language" aria-hidden="true" />
          <span>{nav.langBtn}</span>
        </button>
        <button className={styles.ctrlBtn} onClick={onToggleTheme}>
          <i className={`ti ${theme === 'dark' ? 'ti-sun' : 'ti-moon'}`} aria-hidden="true" />
          <span>{theme === 'dark' ? nav.lightBtn : nav.darkBtn}</span>
        </button>
      </div>
    </nav>
  )
}
