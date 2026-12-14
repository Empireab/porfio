import { useEffect, useState } from 'react'
import './App.css'

const services = [
  {
    number: '01',
    title: 'Full-stack Development',
    text: 'Complete web products built from interface to database, with every layer designed to work together.',
    icon: '◈',
  },
  {
    number: '02',
    title: 'Frontend Development',
    text: 'Fast, responsive, accessible interfaces built with clean code and polished interactions.',
    icon: '✦',
  },
  {
    number: '03',
    title: 'Backend Development',
    text: 'Reliable APIs, authentication, databases, and server-side logic built for real-world use.',
    icon: '⌘',
  },
  {
    number: '04',
    title: 'Graphic Design',
    text: 'Clear, memorable visual assets and brand graphics that give your project a professional identity.',
    icon: '◇',
  },
]

const projects = [
  { title: 'Project 01', type: 'Add your project', color: 'violet', tag: 'Full-stack', url: '#contact' },
  { title: 'Project 02', type: 'Add your project', color: 'teal', tag: 'Frontend', url: '#contact' },
  { title: 'Project 03', type: 'Add your project', color: 'amber', tag: 'Backend', url: '#contact' },
  { title: 'Project 04', type: 'Add your project', color: 'rose', tag: 'Graphic design', url: '#contact' },
  { title: 'Project 05', type: 'Add your project', color: 'blue', tag: 'Full-stack', url: '#contact' },
  { title: 'Project 06', type: 'Add your project', color: 'green', tag: 'Frontend', url: '#contact' },
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [serviceIndex, setServiceIndex] = useState(0)
  const [sent, setSent] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 5000)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    let frameId
    const sectionIds = ['home', 'about', 'services', 'projects', 'contact']

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.28
      let currentSection = 'home'

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) {
          currentSection = id
        }
      })

      setActiveSection(currentSection)
    }

    const handleScroll = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const moveServices = (direction) => {
    setServiceIndex((current) => (current + direction + services.length) % services.length)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <div className={loading ? 'page-loader' : 'page-loader hidden'} aria-hidden={!loading}>
        <div className="loader-grid" />
        <div className="loader-glow" />
        <div className="loader-content">
          <div className="loader-mark">
            <div className="loader-ring loader-ring-one" />
            <div className="loader-ring loader-ring-two" />
            <img src="/logo.jpg" alt="" />
          </div>
          <div className="loader-wordmark">
            <span className="loader-runner" aria-hidden="true">
              <i /><i /><i />
            </span>
            <p>EmpireABWeb</p>
          </div>
          <div className="loader-line"><span /></div>
          <div className="loader-status" aria-label="Building your experience">
            <span className="status-building">Building</span>
            <span className="status-your">your</span>
            <span className="status-experience">experience</span>
          </div>
        </div>
      </div>
      <div className={loading ? 'site-shell loading' : 'site-shell'}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="EmpireABWeb home">
          <img className="brand-mark" src="/logo.jpg" alt="EmpireAB logo" />
          <span>EmpireAB<span>Web</span></span>
        </a>

        <button
          className={menuOpen ? 'menu-button open' : 'menu-button'}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a
            className={activeSection === 'home' ? 'active' : ''}
            href="#home"
            aria-current={activeSection === 'home' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
          <a
            className={activeSection === 'about' ? 'active' : ''}
            href="#about"
            aria-current={activeSection === 'about' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            className={activeSection === 'services' ? 'active' : ''}
            href="#services"
            aria-current={activeSection === 'services' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>
          <a
            className={activeSection === 'projects' ? 'active' : ''}
            href="#projects"
            aria-current={activeSection === 'projects' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>
          <a
            className={activeSection === 'contact' ? 'active' : ''}
            href="#contact"
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Start a project <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-noise" />
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content reveal">
            <p className="eyebrow"><span /> Full-stack developer & designer</p>
            <h1>Full-stack developer.<br /><em>Graphic designer.</em></h1>
            <p className="hero-copy">
              I build complete web products from responsive frontend interfaces and powerful backend
              systems to clean, memorable graphic design.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore our work <ArrowIcon /></a>
              <a className="text-link" href="#contact">Talk to our team <span>→</span></a>
            </div>
            <div className="hero-proof">
              <div><strong>4</strong><span>core skills</span></div>
              <div><strong>UI</strong><span>to database</span></div>
              <div><strong>100%</strong><span>built with purpose</span></div>
            </div>
          </div>

          <div className="hero-visual reveal delay">
            <div className="visual-ring ring-one" />
            <div className="visual-ring ring-two" />
            <div className="browser-card">
              <div className="browser-top">
                <span /><span /><span />
                <div>empireabweb.com</div>
              </div>
              <div className="browser-layout">
                <aside>
                  <img className="mini-logo" src="/logo.jpg" alt="EmpireAB logo" />
                  <i /><i /><i /><i />
                </aside>
                <div className="browser-main">
                  <div className="mock-head">
                    <span>Digital growth</span>
                    <img className="mock-logo" src="/logo.jpg" alt="EmpireAB logo" />
                  </div>
                  <h3>Designed for<br /><em>impact.</em></h3>
                  <div className="mock-lines"><i /><i /><i /></div>
                  <div className="mock-cards">
                    <span><b>24K</b> visitors</span>
                    <span><b>91%</b> engagement</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="empire-photo-card">
              <img src="/empire.jpg" alt="EmpireAB full-stack developer" />
              <span>Full-stack developer</span>
            </div>
            <div className="floating-chip chip-one"><span>✦</span> Clean frontend</div>
            <div className="floating-chip chip-two"><span>↗</span> Powerful backend</div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow"><span /> My foundation</p>
            <h2>Code with purpose.<br /><em>Design with impact.</em></h2>
          </div>
          <div className="about-grid">
            {[
              ['01', 'What I do', 'I create complete web solutions that connect polished interfaces, dependable backend systems, and strong visual design.'],
              ['02', 'My approach', 'I focus on clean, maintainable code and practical solutions that make every product easier to use and grow.'],
              ['03', 'What I build', 'Responsive websites, full-stack applications, APIs, databases, dashboards, and professional graphic assets.'],
              ['04', 'Why work with me', 'You get one focused developer who can take an idea from visual concept and frontend to backend functionality.'],
            ].map(([number, title, text]) => (
              <article className="about-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <i />
              </article>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="services-glow" />
          <div className="section-heading centered">
            <p className="eyebrow"><span /> What I create</p>
            <h2>My expertise,<br /><em>all in one place.</em></h2>
          </div>
          <div className="service-stage">
            <button className="carousel-arrow previous" type="button" aria-label="Previous service" onClick={() => moveServices(-1)}>←</button>
            <div className="service-track">
              {[-1, 0, 1].map((offset) => {
                const index = (serviceIndex + offset + services.length) % services.length
                const service = services[index]
                return (
                  <article className={offset === 0 ? 'service-card active' : 'service-card'} key={`${service.number}-${offset}`}>
                    <div className="service-top">
                      <span>{service.number}</span>
                      <b>{service.icon}</b>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <a href="#contact">Learn more <span>→</span></a>
                  </article>
                )
              })}
            </div>
            <button className="carousel-arrow next" type="button" aria-label="Next service" onClick={() => moveServices(1)}>→</button>
          </div>
          <div className="service-dots">
            {services.map((service, index) => (
              <button
                type="button"
                aria-label={`Show ${service.title}`}
                className={index === serviceIndex ? 'active' : ''}
                onClick={() => setServiceIndex(index)}
                key={service.number}
              />
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow"><span /> Selected work</p>
              <h2>Ideas turned into<br /><em>real-world impact.</em></h2>
            </div>
            <p>Project slots for my completed work. Each card is ready to link to a live project as I add it.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <a
                className={`project-card ${project.color}`}
                href={project.url}
                key={project.title}
                aria-label={`View ${project.title}`}
              >
                <div className="project-preview">
                  <div className="preview-browser">
                    <div><i /><i /><i /></div>
                    <span>0{index + 1}</span>
                  </div>
                  <div className="preview-copy">
                    <small>{project.type}</small>
                    <h3>{project.title}</h3>
                    <b>VIEW PROJECT <span>↗</span></b>
                  </div>
                  <div className="preview-shape" />
                </div>
                <div className="project-meta">
                  <span>{project.tag}</span>
                  <p>{project.title}</p>
                  <b>↗</b>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-glow" />
          <div className="contact-copy">
            <p className="eyebrow"><span /> Start a conversation</p>
            <h2>Have a bold idea?<br /><em>Let’s build it.</em></h2>
            <p>Tell me about your website, application, backend system, or graphic design project. I’ll help turn it into something practical and polished.</p>
            <div className="contact-details">
              <a href="mailto:ab.aghaku@gmail.com">ab.aghaku@gmail.com <span>↗</span></a>
              <a href="https://wa.me/234806276232" target="_blank" rel="noreferrer">WhatsApp: 0806276232 <span>↗</span></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="Jane Smith" required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" placeholder="jane@company.com" required />
            </label>
            <label>
              <span>Tell us about the project</span>
              <textarea name="message" rows="5" placeholder="A few details about your vision..." required />
            </label>
            <button className="button button-primary" type="submit">Send enquiry <ArrowIcon /></button>
            {sent && <p className="success-message">Thank you — your message is ready for our team.</p>}
          </form>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <img className="brand-mark" src="/logo.jpg" alt="EmpireAB logo" />
          <span>EmpireAB<span>Web</span></span>
        </a>
        <p>Full-stack development, frontend, backend, and graphic design.</p>
        <div>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#contact">Contact</a>
        </div>
        <small>© 2026 EmpireABWeb. All rights reserved.</small>
      </footer>
      </div>
    </>
  )
}

export default App
