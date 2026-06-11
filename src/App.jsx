import { useState } from 'react'
import { content } from './data/content'

import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import Skills   from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact  from './components/Contact'

export default function App() {
  const [lang,  setLang]  = useState('en')
  const [theme, setTheme] = useState('dark')

  const t = content[lang]

  function toggleLang() {
    setLang((l) => (l === 'en' ? 'pt' : 'en'))
  }

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <>
      <Navbar
        nav={t.nav} lang={lang} theme={theme}
        onToggleLang={toggleLang} onToggleTheme={toggleTheme}
      />

      <div className="container">
        <Hero     hero={t.hero} />
        <Skills   skills={t.skills} />
        <Projects projectsContent={t.projects} lang={lang} />
        <Timeline id="experience" label={t.experience.label} items={t.experience.items} />
        <Timeline id="education"  label={t.education.label}  items={t.education.items} />
        <Contact  contact={t.contact} />

        <footer style={{
          padding: '2.5rem 0',
          borderTop: '1px solid var(--border2)',
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--text3)',
          letterSpacing: '0.04em',
        }}>
          {t.footer}
        </footer>
      </div>
    </>
  )
}
