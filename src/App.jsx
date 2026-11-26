import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, Check,
  ChevronLeft, ChevronRight, Code2, ExternalLink, Github,
  GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Phone,
  Sun, X, Globe, Layers3, UserRound, Sparkles
} from 'lucide-react'
import {
  profile, education, skillGroups, projects, certifications, softSkills
} from './data'
import './styles.css'

const socialLinks = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail }
]

function IconLink({ href, label, children }) {
  if (!href || href === '#' || href.includes('YOUR_')) return null
  return (
    <a href={href} aria-label={label} title={label}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}>
      {children}
    </a>
  )
}

function Header({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = [
    ['Home', '#home'], ['About', '#about'], ['Projects', '#projects'],
    ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact']
  ]

  return (
    <header className="site-header">
     <a className="brand-logo" href="#home" onClick={() => setMenuOpen(false)}>
  <img
    src="/vinayak-codes-logo.png"
    alt="Vinayak Codes"
    className="brand-logo-image"
  />
  <span className="brand-logo-name">vinayak.codes</span>
</a>

      <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
        {navItems.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <div className="header-tools">
        <button className="icon-button" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button menu-button" onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = document.querySelector(`[data-reveal="${CSS.escape(String(delay))}-${className}"]`)
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { threshold: 0.08 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [delay, className])

  return (
    <div data-reveal={`${delay}-${className}`} className={`reveal ${shown ? 'reveal-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}>
      {children}
    </div>
  )
}

function SectionTitle({ eyebrow, title, description, number, icon: Icon = Sparkles }) {
  return (
    <div className="section-title">
      <div className="section-title-main">
        <span className="eyebrow"><Icon size={14} /> {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="section-title-aside">
        <span className="section-number">{number}</span>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <Reveal>
          <div className="availability"><span className="status-dot" /> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</div>
        </Reveal>
        <Reveal delay={80}>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Building practical<br /><span>software solutions.</span></h1>
        </Reveal>
        <Reveal delay={150}>
          <p className="hero-summary">{profile.objective}</p>
          <div className="hero-role"><Code2 size={17} /> {profile.specialty}</div>
        </Reveal>
        <Reveal delay={220}>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href="#contact">Contact me <ArrowDown size={16} /></a>
          </div>
        </Reveal>
        <Reveal delay={290}>
          <div className="hero-socials">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <IconLink key={label} href={href} label={label}><Icon size={18} /></IconLink>
            ))}
            <span className="social-location"><MapPin size={14} /> {profile.location}</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="hero-profile" delay={120}>
        <div className="portrait-frame">
          <div className="portrait-ring">
            <img src="/profile.png" alt="Vinayak Maskar" width="320" height="320" />
          </div>
          <span className="portrait-orbit orbit-a" />
          <span className="portrait-orbit orbit-b" />
        </div>
        <div className="portrait-caption">
          <span className="portrait-label">SOFTWARE DEVELOPER</span>
          <h2>Vinayak Maskar<span>.</span></h2>
          <p>Java Full Stack Developer</p>
          <div className="portrait-socials">
            <IconLink href={profile.github} label="GitHub"><Github size={17} /></IconLink>
            <IconLink href={profile.linkedin} label="LinkedIn"><Linkedin size={17} /></IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email"><Mail size={17} /></IconLink>
          </div>
        </div>
      </Reveal>

      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 06</span></div>
    </section>
  )
}

function About() {
  const facts = [
    { value: '2025–27', label: 'MCA journey', icon: GraduationCap },
    { value: String(projects.length), label: 'Featured projects', icon: Layers3 },
    { value: 'Java', label: 'Primary focus', icon: Code2 }
  ]
  return (
    <section className="section-shell section-block" id="about">
      <SectionTitle eyebrow="ABOUT ME" title={<>A little about<br /><span>my approach.</span></>} number="01"
        description="A quick introduction to my background, interests and approach to building software." icon={UserRound} />
      <div className="about-grid">
        <Reveal><div className="about-statement">
          <span className="quote-mark">“</span>
          <h3>I enjoy turning complex requirements into <em>clear, useful software.</em></h3>
          <div className="small-rule" />
          <p>Curious by nature. Practical by approach.</p>
        </div></Reveal>
        <Reveal delay={100}><div className="about-content">
          <p>I'm a computer science graduate and currently pursuing my Master of Computer Applications at KIT's IMER, Kolhapur. My primary interest is Java-based backend and full-stack development.</p>
          <p>Through academic and personal projects, I've worked with Spring Boot, REST APIs, relational databases, React and integrations such as AI-assisted resume evaluation and online code execution.</p>
          <p>I value readable code, practical problem-solving and understanding how systems work end to end — from the user interface to the database.</p>
          <div className="fact-grid">{facts.map(({ value, label, icon: Icon }) => <div className="fact-card" key={label}><Icon size={18} /><strong>{value}</strong><span>{label}</span></div>)}</div>
        </div></Reveal>
      </div>
    </section>
  )
}

function Projects() {
  const [active, setActive] = useState(0)
  const project = projects[active]
  const move = direction => setActive(index => (index + direction + projects.length) % projects.length)

  return (
    <section className="section-shell section-block" id="projects">
      <SectionTitle eyebrow="SELECTED WORK" title={<>Projects built<br /><span>to solve problems.</span></>} number="02"
        description="A selection of applications built to explore real product workflows and full-stack engineering." icon={BriefcaseBusiness} />
      <div className="project-toolbar">
        <span><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(projects.length).padStart(2, '0')}</span>
        <div className="toolbar-buttons">
          <button className="icon-button" onClick={() => move(-1)} aria-label="Previous project"><ChevronLeft size={19} /></button>
          <button className="icon-button" onClick={() => move(1)} aria-label="Next project"><ChevronRight size={19} /></button>
        </div>
      </div>

      <div className="project-card" key={project.id}>
        <div className="project-copy">
          <span className="project-type">{project.number} · {project.category}</span>
          <h3>{project.name}<span>.</span></h3>
          <p className="project-tagline">{project.tagline}</p>
          <p className="project-description">{project.description}</p>
          <div className="project-detail-grid">
            <div><span>THE PROBLEM</span><p>{project.problem}</p></div>
            <div><span>THE APPROACH</span><p>{project.solution}</p></div>
          </div>
          <div className="project-highlights"><span>KEY CONTRIBUTIONS</span><ul>{project.highlights.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul></div>
          <div className="project-tech"><span>TECH STACK</span><div>{project.stack.map(item => <span key={item}>{item}</span>)}</div></div>
          <div className="project-links">
            <span className="muted-link"><Github size={16} /> Repository link to be added</span>
            <span className="muted-link"><Globe size={16} /> Live demo not provided</span>
          </div>
        </div>
        <div className="project-preview">
          <div className="preview-top"><span /><span /><span /><b>{project.name.toLowerCase()}.app</b></div>
          <div className={`preview-screen preview-${project.visual}`}>
            {project.visual === 'recruitment' && <div className="preview-dashboard"><aside><i /><i /><i /><i /></aside><div className="preview-main"><b>Recruitment overview</b><div className="preview-stats"><i /><i /><i /></div><div className="preview-table"><i /><i /><i /><i /></div><div className="preview-bars"><i /><i /><i /></div></div></div>}
            {project.visual === 'martify' && <div className="preview-grocery"><b>Fresh picks for you</b><div><i>🥑</i><i>🍓</i><i>🥕</i><i>🥦</i></div><span>Explore groceries ↗</span></div>}
            {project.visual === 'vehicles' && <div className="preview-vehicle"><b>Find your next ride</b><div className="car-shape"><i /></div><span>Search vehicles　⌕</span></div>}
          </div>
          <span className="preview-caption">PROJECT SNAPSHOT · CONCEPTUAL UI</span>
        </div>
      </div>
      <div className="project-pagination">{projects.map((item, index) => <button key={item.id} onClick={() => setActive(index)} aria-label={`Show ${item.name}`} className={index === active ? 'active' : ''} />)}</div>
    </section>
  )
}

function Skills() {
  const [selected, setSelected] = useState('All')
  const categories = ['All', ...skillGroups.map(group => group.name)]
  const groups = skillGroups.filter(group => selected === 'All' || group.name === selected)

  return (
    <section className="section-shell section-block section-soft" id="skills">
      <SectionTitle eyebrow="MY TOOLKIT" title={<>Technologies I<br /><span>work with.</span></>} number="03"
        description="A practical toolkit for building full-stack applications, with a focus on Java backend development." icon={Code2} />
      <div className="filter-row">{categories.map(category => <button key={category} onClick={() => setSelected(category)} className={selected === category ? 'filter-chip active' : 'filter-chip'}>{category}</button>)}</div>
      <div className="skills-grid">{groups.map((group, index) => <Reveal key={group.name} delay={index * 55}><article className="skill-card"><div className="skill-card-meta"><span>0{index + 1}</span><span>{group.skills.length} SKILLS</span></div><h3>{group.name}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article></Reveal>)}</div>
      <div className="soft-skill-panel"><span className="eyebrow">HOW I WORK</span><div>{softSkills.map(skill => <span key={skill}><Check size={14} />{skill}</span>)}</div></div>
    </section>
  )
}

function Education() {
  return (
    <section className="section-shell section-block" id="education">
      <SectionTitle eyebrow="EDUCATION & LEARNING" title={<>The foundation<br /><span>behind the work.</span></>} number="04"
        description="My academic path and the courses that support my software development journey." icon={GraduationCap} />
      <div className="education-grid">
        <div className="education-list">{education.map((item, index) => <Reveal key={item.short} delay={index * 80}><article className="education-card"><div className="education-icon">{index === 0 ? <GraduationCap size={20} /> : <Award size={20} />}</div><div className="education-body"><div className="education-meta"><span>{item.period}</span><span className={item.status === 'Currently pursuing' ? 'status-current' : 'status-complete'}>{item.status}</span></div><h3>{item.degree}</h3><h4>{item.institute}</h4><p>{item.detail}</p><div className="education-foot"><span><MapPin size={13} />{item.place}</span>{item.score && <strong>{item.score}</strong>}</div></div></article></Reveal>)}</div>
        <Reveal className="certification-panel"><div className="cert-icon"><Award size={22} /></div><span className="eyebrow">CERTIFICATIONS</span><h3>Learning beyond<br />the classroom.</h3><div className="cert-list">{certifications.map((cert, index) => <div className="cert-row" key={cert.name}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{cert.name}</strong><small>{cert.issuer} · {cert.kind}</small></div><ArrowUpRight size={15} /></div>)}</div><p className="cert-note">Certificate dates and verification links are available on certificates</p></Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const subject = encodeURIComponent('Software Developer Opportunity')
  const body = encodeURIComponent('Hello Vinayak,\n\nI came across your portfolio and would like to connect.\n\n')
  return (
    <section className="section-shell section-block contact-section" id="contact">
      <SectionTitle eyebrow="LET'S CONNECT" title={<>Have an opportunity<br /><span>or a project in mind?</span></>} number="05"
        description="I'm interested in software development opportunities, internships and meaningful projects." icon={Mail} />
      <div className="contact-card">
        <div className="contact-message"><span className="availability"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</span><h3>Let's build<br />something useful.</h3><a className="button button-primary" href={`mailto:${profile.email}?subject=${subject}&body=${body}`}>Send me an email <ArrowUpRight size={17} /></a></div>
        <div className="contact-items">
          <a href={`mailto:${profile.email}`}><span><Mail size={17} /> Email</span><strong>{profile.email}<ArrowUpRight size={15} /></strong></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><span><Phone size={17} /> Phone</span><strong>{profile.phone}<ArrowUpRight size={15} /></strong></a>
          <div><span><MapPin size={17} /> Location</span><strong>{profile.location}</strong></div>
          <div className="contact-socials"><span>Find me online</span><div><IconLink href={profile.github} label="GitHub"><Github size={18} /></IconLink><IconLink href={profile.linkedin} label="LinkedIn"><Linkedin size={18} /></IconLink><IconLink href={`mailto:${profile.email}`} label="Email"><Mail size={18} /></IconLink></div></div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand-logo" href="#home">
        <img
          src="/vinayak-codes-logo.png"
          alt="Vinayak Codes"
          className="brand-logo-image"
        />
        <span className="brand-logo-name">vinayak.codes</span>
      </a>

      <span>Designed & built by Vinayak Maskar</span>
      <a href="#home">BACK TO TOP ↑</a>
      <small>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</small>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('vm-theme') === 'light' ? 'light' : 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('vm-theme', theme)
  }, [theme])

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const percent = max > 0 ? (window.scrollY / max) * 100 : 0
      document.documentElement.style.setProperty('--scroll-progress', `${percent}%`)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    updateProgress()
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div className="app">
      <div className="scroll-progress" />
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a>
    </div>
  )
}
