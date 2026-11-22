import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const skills = [
  'Web Development',
  'Python Programming',
  'JavaScript',
  'Computer Science',
  'Cybersecurity',
  'Artificial Intelligence',
  'Software Development',
  'Git & GitHub',
]

const projects = [
  {
    name: 'Aquin Anil Portfolio',
    description: 'My personal portfolio and developer profile.',
    url: 'https://v0-aquin.vercel.app/',
  },
  {
    name: 'HubSmart',
    description: 'A web-based project.',
    url: 'https://v0-hubsmart.vercel.app/',
  },
  {
    name: 'Vortex SMP',
    description: 'Minecraft server and community project.',
    url: 'https://v0-vortex-smp.vercel.app/',
  },
  {
    name: 'SMM Store',
    description: 'Social media marketing platform.',
    url: 'https://followerig.lovable.app/',
  },
  {
    name: 'YUGAM SMP',
    description: 'Minecraft survival and community project.',
  },
]

export default function Portfolio() {
  return (
    <main className="portfolio-page" id="home">
      <header className="site-header">
        <Link href="#home" className="wordmark" aria-label="Aquin Anil, home">
          AQ<span>.</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#links">Links</a>
        </nav>
        <a
          className="header-social"
          href="https://github.com/aquinanil79-web"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Aquin Anil on GitHub"
        >
          <span aria-hidden="true" className="brand-mark">GH</span>
        </a>
      </header>

      <section className="hero page-gutter" aria-labelledby="hero-title">
        <div className="hero-status"><span aria-hidden="true" /> Available for learning &amp; collaboration</div>
        <div className="hero-content">
          <p className="hero-kicker">Student · Aspiring Software Developer · Kerala, India</p>
          <h1 id="hero-title">Aquin Anil<span>.</span></h1>
          <p className="hero-tagline">Building with technology.<br />Learning through innovation.</p>
          <p className="hero-intro">
            I&apos;m a student and technology enthusiast passionate about software development,
            cybersecurity, AI, and building useful digital products. I enjoy exploring new
            technologies and turning ideas into practical projects.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore My Projects <ArrowDown size={16} />
            </a>
            <a className="button-secondary" href="#about">About Me</a>
            <a
              className="text-link"
              href="https://github.com/aquinanil79-web"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>PORTFOLIO</span>
          <b>01</b>
        </div>
      </section>

      <section className="about-section page-gutter" id="about" aria-labelledby="about-title">
        <p className="section-label"><span>01</span> About</p>
        <div className="about-grid">
          <h2 id="about-title">A little about me</h2>
          <p>
            I&apos;m Aquin Anil, a student from Kerala with a strong interest in technology and
            software development. I enjoy learning about computer science, exploring cybersecurity,
            and building websites and digital projects. My goal is to continuously improve my
            technical skills and create meaningful solutions through technology.
          </p>
        </div>
      </section>

      <section className="skills-section page-gutter" id="skills" aria-labelledby="skills-title">
        <p className="section-label"><span>02</span> Skills &amp; Interests</p>
        <div className="skills-heading">
          <h2 id="skills-title">Learning by building</h2>
          <p>Areas I&apos;m actively exploring and developing through study and hands-on projects.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{skill}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section page-gutter" id="projects" aria-labelledby="projects-title">
        <p className="section-label"><span>03</span> Featured Projects</p>
        <div className="section-heading">
          <h2 id="projects-title">Selected work</h2>
          <p>A small collection of projects and community builds.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div className="project-number">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="project-line" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.url ? (
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.name} live website`}
                >
                  Live Website <ArrowUpRight size={15} />
                </a>
              ) : (
                <span className="project-status">Community Project</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="links-section page-gutter" id="links" aria-labelledby="links-title">
        <p className="section-label"><span>04</span> Social Links</p>
        <div className="links-grid">
          <div>
            <h2 id="links-title">Let&apos;s connect</h2>
            <p>Explore my work or follow along as I continue learning.</p>
          </div>
          <a
            href="https://github.com/aquinanil79-web"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span aria-hidden="true" className="brand-mark social-brand">GH</span>
            <span><small>GitHub</small><strong>aquinanil79-web</strong></span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/aquin-anil/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span aria-hidden="true" className="brand-mark social-brand">in</span>
            <span><small>LinkedIn</small><strong>Aquin Anil</strong></span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <footer className="site-footer page-gutter">
        <Link href="#home" className="footer-mark">AQ<span>.</span></Link>
        <p>© {new Date().getFullYear()} Aquin Anil</p>
        <p>Kerala, India</p>
      </footer>
    </main>
  )
}
