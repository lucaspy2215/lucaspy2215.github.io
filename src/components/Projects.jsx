import { projects } from '../data/content'
import styles from './Projects.module.css'

// SVG placeholder patterns per project type
function ProjectThumb({ color, icon, pattern }) {
  const c = color
  const dim = `0 0 320 160`

  const patterns = {
    mobile: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        <rect x="130" y="20" width="60" height="110" rx="8" fill="none" stroke={c} strokeWidth="1.5" strokeOpacity="0.5"/>
        <rect x="137" y="32" width="46" height="68" rx="3" fill={c} fillOpacity="0.07"/>
        <line x1="148" y1="27" x2="172" y2="27" stroke={c} strokeWidth="1.5" strokeOpacity="0.5" strokeLinecap="round"/>
        <circle cx="160" cy="120" r="4" fill={c} fillOpacity="0.4"/>
        {[0,1,2].map(i => <rect key={i} x={141} y={37+i*12} width={42*(0.9-i*0.15)} height="6" rx="2" fill={c} fillOpacity={0.15-i*0.03}/>)}
        <rect x="141" y="72" width="42" height="18" rx="3" fill={c} fillOpacity="0.15"/>
        <line x1="60" y1="80" x2="125" y2="80" stroke={c} strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="3,3"/>
        <line x1="195" y1="80" x2="260" y2="80" stroke={c} strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="3,3"/>
        {[0,1,2,3].map(i => <circle key={i} cx={68+i*16} cy={60+i*10} r="2" fill={c} fillOpacity="0.2"/>)}
        {[0,1,2,3].map(i => <circle key={i} cx={250-i*16} cy={60+i*10} r="2" fill={c} fillOpacity="0.2"/>)}
      </svg>
    ),
    network: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        {[[160,80],[80,45],[240,45],[60,115],[260,115],[130,130],[190,130]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r={i===0?7:4} fill={c} fillOpacity={i===0?0.5:0.25}/>
        ))}
        {[[160,80,80,45],[160,80,240,45],[160,80,60,115],[160,80,260,115],[160,80,130,130],[160,80,190,130],[80,45,60,115],[240,45,260,115]].map(([x1,y1,x2,y2],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="0.75" strokeOpacity="0.25"/>
        ))}
        {[20,40,60,80,100,120,140,160,180,200,220,240,260,280,300].map((x,i) => (
          <circle key={i} cx={x} cy={i%2===0?20:140} r="1.5" fill={c} fillOpacity="0.1"/>
        ))}
      </svg>
    ),
    grid: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        {[0,1,2,3].map(col => [0,1,2].map(row => (
          <rect key={`${col}-${row}`} x={60+col*56} y={25+row*44} width={48} height={35}
            rx="3" fill={c} fillOpacity={0.05+Math.random()*0.1}
            stroke={c} strokeWidth="0.75" strokeOpacity="0.3"/>
        )))}
        {[0,1,2,3].map(col => (
          <rect key={col} x={60+col*56} y={25} width={48} height={8} rx="2" fill={c} fillOpacity="0.2"/>
        ))}
        <line x1="40" y1="15" x2="40" y2="145" stroke={c} strokeWidth="0.5" strokeOpacity="0.15"/>
        <line x1="40" y1="145" x2="280" y2="145" stroke={c} strokeWidth="0.5" strokeOpacity="0.15"/>
      </svg>
    ),
    dots: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        {Array.from({length:10},(_,row)=>Array.from({length:18},(_,col)=>(
          <circle key={`${row}-${col}`} cx={20+col*16} cy={15+row*15} r="1.5"
            fill={c} fillOpacity={0.05+((row+col)%3)*0.07}/>
        )))}
        <rect x="90" y="40" width="140" height="80" rx="6" fill={c} fillOpacity="0.06" stroke={c} strokeWidth="1" strokeOpacity="0.3"/>
        <rect x="106" y="54" width="80" height="8" rx="2" fill={c} fillOpacity="0.3"/>
        {[0,1,2].map(i=><rect key={i} x="106" y={70+i*14} width={108-i*20} height="6" rx="2" fill={c} fillOpacity="0.12"/>)}
      </svg>
    ),
    wave: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        {[0,1,2,3,4].map(i=>(
          <path key={i}
            d={`M0,${90+i*8} Q80,${70+i*8} 160,${90+i*8} Q240,${110+i*8} 320,${90+i*8}`}
            fill="none" stroke={c} strokeWidth="0.75" strokeOpacity={0.15-i*0.025}/>
        ))}
        {[0,1,2,3,4].map(i=>(
          <path key={i}
            d={`M0,${70-i*8} Q80,${50-i*8} 160,${70-i*8} Q240,${90-i*8} 320,${70-i*8}`}
            fill="none" stroke={c} strokeWidth="0.75" strokeOpacity={0.15-i*0.025}/>
        ))}
        <circle cx="160" cy="80" r="20" fill={c} fillOpacity="0.08" stroke={c} strokeWidth="1" strokeOpacity="0.4"/>
        <circle cx="160" cy="80" r="10" fill={c} fillOpacity="0.15"/>
      </svg>
    ),
    chart: (
      <svg viewBox={dim} xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#0a0a14"/>
        <line x1="50" y1="20" x2="50" y2="130" stroke={c} strokeWidth="0.75" strokeOpacity="0.3"/>
        <line x1="50" y1="130" x2="290" y2="130" stroke={c} strokeWidth="0.75" strokeOpacity="0.3"/>
        {[0,1,2,3].map(i=>(
          <line key={i} x1="50" y1={40+i*22} x2="290" y2={40+i*22}
            stroke={c} strokeWidth="0.4" strokeOpacity="0.1" strokeDasharray="4,4"/>
        ))}
        <polyline
          points="50,110 90,95 130,105 170,70 210,80 250,55 290,45"
          fill="none" stroke={c} strokeWidth="1.5" strokeOpacity="0.8" strokeLinejoin="round"/>
        <polyline
          points="50,110 90,95 130,105 170,70 210,80 250,55 290,45"
          fill={c} fillOpacity="0.06" stroke="none"
          transform="translate(0,20)"/>
        {[[50,110],[90,95],[130,105],[170,70],[210,80],[250,55],[290,45]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="3" fill={c} fillOpacity="0.7"/>
        ))}
      </svg>
    ),
  }

  return (
    <div className={styles.thumb}>
      {patterns[pattern] || patterns.dots}
      <div className={styles.thumbIcon} style={{ color: c, borderColor: `${c}40` }}>
        <i className={`ti ${icon}`} aria-hidden="true" />
      </div>
    </div>
  )
}

export default function Projects({ projectsContent, lang }) {
  return (
    <section id="projects">
      <div className="section-label">{projectsContent.label}</div>
      <div className={styles.grid}>
        {projects.map((p) => (
          <div key={p.name} className={styles.card} style={{ '--card-accent': p.color }}>
            <ProjectThumb color={p.color} icon={p.icon} pattern={p.bgPattern} />
            <div className={styles.body}>
              <div className={styles.header}>
                <span className={styles.name}>{p.name}</span>
                <span className={styles.lang}>{p.lang}</span>
              </div>
              <p className={styles.desc}>{p.desc[lang]}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              <a className={styles.link} href={p.url} target="_blank" rel="noreferrer">
                <i className="ti ti-brand-github" aria-hidden="true" />
                {projectsContent.viewLabel}
                <i className="ti ti-arrow-up-right" aria-hidden="true" style={{ fontSize: 12 }} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
