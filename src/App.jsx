import { useState, useEffect } from 'react'
import {
  Download, FileText, MessageCircle, ArrowRight, Check, Trophy, GraduationCap, Mail,
  Linkedin, Github, Award, Quote, User, Briefcase, FolderKanban, Sparkles, X, UserCheck, MapPin, Clock,
} from 'lucide-react'
import {
  profile, nav, stats, strengths, about, experience, projects,
  achievements, education, certifications, testimonials, tools, languages, competencies,
} from './data.js'
import { track, analyticsEnabled } from './analytics.js'

// Section heading with a teal icon badge, so every section looks the same
const Heading = ({ icon: Icon, children }) => (
  <h3 className="title"><span className="t-ico"><Icon size={20} /></span>{children}</h3>
)

// Logo mark: stylised "A"
const Logo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M3 36 L16.5 4 L20 4 L20 12.5 L11 36Z" fill="#2bb5a6" />
    <path d="M20 4 L23.5 4 L37 36 L29 36 L20 12.5Z" fill="#0d9488" />
    <path d="M13.5 29 L26.5 29 L23.8 22.5 L16.2 22.5Z" fill="#2bb5a6" />
  </svg>
)

// WhatsApp logo as an inline SVG icon
const WhatsAppIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

// opens a WhatsApp chat with the first message already typed (visitor just presses send)
const whatsappLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`

// Cut-out portrait with an initials fallback if the file is missing
function Photo() {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="photo-fallback">AM</div>
  return <img src={profile.photo} alt={`${profile.name} – ${profile.role}`} width="918" height="794" fetchPriority="high" onError={() => setFailed(true)} />
}

function Header() {
  return (
    <header className="header">
      <a href="#home" className="brand">
        <Logo />
        <span><strong>{profile.name}</strong><small>Project Manager</small></span>
      </a>
      <nav className="nav">
        {nav.map((n) => (<a key={n} href={`#${n.toLowerCase()}`}>{n}</a>))}
      </nav>
      <a className="btn btn-dark btn-sm" href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => track('resume_view')}>
        <FileText size={14} /> View Resume
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      {/* layered backgrounds: blurred office photo, white veil, teal corner wave */}
      <div className="hero-bg" />
      <div className="hero-veil" />
      <img className="hero-wave" src="/backgrounds/corner-wave.jpg" alt="" />
      <div className="hero-text">
        <span className="bar" />
        <p className="hello">Hello, I’m</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p className="lead">{profile.tagline}</p>
        <div className="actions">
          <a className="btn btn-dark" href="#contact"><MessageCircle size={16} /> Let’s Connect</a>
          <a className="btn btn-outline" href="#projects"><Download size={16} /> View My Work</a>
        </div>
        <div className="stats">
          {stats.map((s) => (<div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>))}
        </div>
      </div>
      <div className="hero-photo"><Photo /></div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="container about">
      <div>
        <Heading icon={User}>About Me</Heading>
        <p>{about}</p>
        <a className="btn btn-dark btn-sm" href="#experience">Know More About Me <ArrowRight size={14} /></a>
      </div>
      <div className="strengths">
        {strengths.map(({ icon: Icon, title, text }) => (
          <div key={title} className="strength">
            <span className="ico"><Icon size={26} /></span>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="container experience">
      <div>
        <Heading icon={Briefcase}>Professional Experience</Heading>
        <ul className="timeline">
          {experience.map((e) => (
            <li key={e.period}>
              <time>{e.period}</time>
              <div>
                <h4>{e.role} – {e.org}</h4>
                <small className="place">{e.place}</small>
                <ul className="points">
                  {e.points.map(([label, text]) => (
                    <li key={label}><b>{label}:</b> {text}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Modal with the full details of one project
function ProjectModal({ project, onClose }) {
  // close on Escape and lock page scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  const { icon: Icon } = project
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className={`modal-hero${project.img ? '' : ' noimg'}`} style={project.img ? { backgroundImage: `url(${project.img})` } : undefined}>
          <span className="badge"><Icon size={22} /></span>
        </div>
        <div className="modal-body">
          <h3>{project.title}</h3>
          <div className="meta">
            <span><UserCheck size={14} /> {project.role}</span>
            {project.client && <span><MapPin size={14} /> {project.client}</span>}
            {project.duration && <span><Clock size={14} /> {project.duration}</span>}
          </div>
          <p className="summary">{project.summary}</p>
          <h4>What I did</h4>
          <ul className="points">
            {project.highlights.map((h) => (<li key={h}>{h}</li>))}
          </ul>
          {project.capabilities && (
            <>
              <h4>{project.capabilitiesTitle || 'Key features'}</h4>
              <div className="cap-grid">
                {project.capabilities.map((g) => (
                  <div key={g.title} className="cap">
                    <b>{g.title}</b>
                    <ul className="points">
                      {g.items.map((i) => (<li key={i}>{i}</li>))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
          <h4>Tech &amp; tools</h4>
          <div className="tags">{project.stack.map((t) => (<span key={t}>{t}</span>))}</div>
        </div>
      </div>
    </div>
  )
}

// Modal listing every project; picking one opens its details
function AllProjectsModal({ onClose, onSelect }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="All projects" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close flat" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="modal-body list-body">
          <h3>All Projects</h3>
          <p className="summary">Key projects from my work at Maple Tech Space Pvt. Ltd. Select one to see the full details.</p>
          <ul className="all-list">
            {projects.map((p) => {
              const Icon = p.icon
              return (
                <li key={p.title}>
                  <button onClick={() => onSelect(p)}>
                    <span className={`thumb${p.img ? '' : ' noimg'}`} style={p.img ? { backgroundImage: `url(${p.img})` } : undefined}><span className="badge sm"><Icon size={16} /></span></span>
                    <span className="info">
                      <b>{p.title}</b>
                      <small>{p.duration ? `${p.role} · ${p.duration}` : p.role}</small>
                      <span>{p.text}</span>
                    </span>
                    <ArrowRight size={16} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [open, setOpen] = useState(null)
  const [showAll, setShowAll] = useState(false)
  return (
    <section id="projects" className="container">
      <div className="row-between">
        <Heading icon={FolderKanban}>Featured Projects</Heading>
        <button className="link link-btn nopad" onClick={() => setShowAll(true)}>View All Projects <ArrowRight size={14} /></button>
      </div>
      <div className="cards">
        {projects.map((p) => {
          const Icon = p.icon
          return (
            <article key={p.title} className="card">
              <div className={`card-top${p.img ? '' : ' noimg'}`} style={p.img ? { backgroundImage: `url(${p.img})` } : undefined}>
                <span className="badge"><Icon size={22} /></span>
              </div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
              <button className="link link-btn" onClick={() => { track('project_view', { project: p.title }); setOpen(p) }}>View Details <ArrowRight size={13} /></button>
            </article>
          )
        })}
      </div>
      {showAll && (
        <AllProjectsModal
          onClose={() => setShowAll(false)}
          onSelect={(p) => { track('project_view', { project: p.title }); setShowAll(false); setOpen(p) }}
        />
      )}
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

function Skills() {
  return (
    <>
      <section id="skills" className="container">
        <Heading icon={Sparkles}>Skills &amp; Expertise</Heading>
        <div className="skill-groups">
          <div className="skill-group wide">
            <h4>Core Competencies</h4>
            <div className="chips-flow">
              {competencies.map((c) => (<span key={c} className="chip"><i><Check size={14} /></i>{c}</span>))}
            </div>
          </div>
          <div className="skill-group">
            <h4>Tools</h4>
            <div className="chips-flow">
              {tools.map((t) => (<span key={t} className="chip"><i><Check size={14} /></i>{t}</span>))}
            </div>
            <h4 className="gap">Languages</h4>
            <ul className="langs">
              {languages.map((l) => (<li key={l.name}><b>{l.name}</b><span>{l.level}</span></li>))}
            </ul>
          </div>
        </div>
      </section>
      <div className="band tint"><section className="container duo">
        <div>
          <Heading icon={Trophy}>Key Achievements</Heading>
          <ul className="checks">
            {achievements.map((a) => (<li key={a}><Check size={16} color="#0d9488" />{a}</li>))}
          </ul>
        </div>
        <div id="education">
          <Heading icon={GraduationCap}>Education</Heading>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree}><b>{e.degree}</b><span>{e.school}</span></li>
            ))}
          </ul>
        </div>
      </section></div>
    </>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="container">
      <div className="cert-wrap">
        <div>
          <Heading icon={Award}>Training &amp; Certifications</Heading>
          <ul className="certs">
            {certifications.map((c) => (<li key={c}><Award size={16} color="#0d9488" />{c}</li>))}
          </ul>
        </div>
        <img className="cert-art" src="/illustrations/learning-illustration.jpg" alt="" loading="lazy" />
      </div>
    </section>
  )
}

// Testimonials from colleagues and stakeholders (only entries with a real quote are shown)
function Testimonials() {
  const items = testimonials.filter((t) => t.quote && t.quote.trim())
  if (items.length === 0) return null
  const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div className="band tint"><section id="testimonials" className="container">
      <Heading icon={Quote}>What People Say</Heading>
      <div className="t-grid">
        {items.map((t) => (
          <figure key={t.name} className="t-card">
            <Quote size={26} className="t-mark" />
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="t-avatar">{initials(t.name)}</span>
              <span>
                <b>{t.name}</b>
                <small>{t.company ? `${t.role}, ${t.company}` : t.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section></div>
  )
}

function Contact() {
  return (
    <section id="contact" className="container contact-wrap">
      <div className="contact-card" style={{ backgroundImage: 'url(/backgrounds/quote-background.jpg)' }}>
        <div className="quote">
          <div>
            <h3 className="contact-title">Let’s work together</h3>
            <p className="contact-sub">Have a project or an opportunity in mind? I’d be glad to hear about it.</p>
          </div>
        </div>
        <div className="contact-cta">
          <p>I’d love to hear from you! Reach out for collaboration, opportunities or just a quick hello.</p>
          <div className="actions">
            <a className="btn btn-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { place: 'contact' })}><WhatsAppIcon /> WhatsApp</a>
            <a className="btn btn-dark" href={`mailto:${profile.email}`} onClick={() => track('email_click', { place: 'contact' })}><Mail size={16} /> Email Me</a>
            <a className="btn btn-outline" href={profile.linkedin} target="_blank" rel="noreferrer" onClick={() => track('linkedin_click', { place: 'contact' })}><Linkedin size={16} /> LinkedIn</a>
          </div>
        </div>
        <img className="plane" src="/backgrounds/contact-paper-plane.jpg" alt="" loading="lazy" />
      </div>
      <ul className="contact-lines">
        <li><b>Email:</b> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li><b>Phone:</b> <a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a></li>
        <li><b>LinkedIn:</b> <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinDisplay}</a></li>
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" style={{ backgroundImage: 'url(/backgrounds/footer-background.jpg)' }}>
      <div className="footer-shade">
        <div className="container footer-top">
          <div><strong>{profile.name}</strong><small>Project Manager</small></div>
          <nav>{nav.map((n) => (<a key={n} href={`#${n.toLowerCase()}`}>{n}</a>))}</nav>
          <div className="social">
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" onClick={() => track('linkedin_click', { place: 'footer' })}><Linkedin size={18} /></a>
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer" onClick={() => track('github_click')}><Github size={18} /></a>
            <a href={whatsappLink} aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { place: 'footer' })}><WhatsAppIcon size={18} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" onClick={() => track('email_click', { place: 'footer' })}><Mail size={18} /></a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>{analyticsEnabled && <>This site uses Google Analytics to count visits. </>}Designed with <span className="heart">♥</span> for great opportunities</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="band tint"><About /></div>
        <Experience />
        <div className="band tint"><Projects /></div>
        <Skills />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
