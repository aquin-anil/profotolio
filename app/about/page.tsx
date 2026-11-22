import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Me - Aquin Anil',
  description:
    'About Aquin Anil, a Class 11 student from Kerala interested in computer science, artificial intelligence, cybersecurity, software development, web development, and networking.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <main className="portfolio-page about-page" id="about">
      <header className="site-header">
        <Link href="/#home" className="wordmark" aria-label="Aquin Anil, home">
          AQ<span>.</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/#about">About</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#links">Links</Link>
        </nav>
        <Link
          className="header-social"
          href="https://github.com/aquinanil79-web"
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Aquin Anil on GitHub"
        >
          <span aria-hidden="true" className="brand-mark">GH</span>
        </Link>
      </header>

      <section className="about-page-hero page-gutter" aria-labelledby="about-page-title">
        <Link className="back-link" href="/#about">
          <ArrowLeft size={15} /> Back to portfolio
        </Link>
        <p className="section-label"><span>01</span> About Me</p>
        <h1 id="about-page-title">Aquin Anil</h1>
        <p className="about-page-subtitle">
          Student · Technology Enthusiast · Aspiring Technology Professional
        </p>
      </section>

      <section className="about-page-content page-gutter" aria-label="About Aquin Anil">
        <div className="about-page-copy">
          <p>
            My name is <strong>Aquin Anil</strong>, and I am a student from Kerala, India,
            currently studying in Class 11 under the Kerala State Syllabus, with Computer
            Science and Mathematics as my main subjects.
          </p>
          <p>
            I am a passionate and technology-oriented student who is highly interested in
            learning new things and exploring the world of technology. My main areas of
            interest include Computer Science, Artificial Intelligence, Cybersecurity,
            Software Development, Web Development, and Networking.
          </p>
          <p>
            I enjoy building websites, developing applications, experimenting with AI tools,
            and working on real-world technology projects. I also have experience managing
            Minecraft server communities, developing Discord bots, and exploring different
            programming technologies.
          </p>
          <p>
            I am continuously working to improve my technical knowledge, programming skills,
            creativity, and problem-solving abilities. I believe in learning through practical
            experience rather than focusing only on theory.
          </p>
          <p>
            My ambition is to become a successful technology professional, contribute to
            innovative projects, and build solutions that make a positive difference in the
            digital world.
          </p>
        </div>
        <aside className="about-page-facts" aria-label="Personal details">
          <dl>
            <div><dt>Name</dt><dd>Aquin Anil</dd></div>
            <div><dt>Location</dt><dd>Kerala, India</dd></div>
            <div><dt>Education</dt><dd>Class 11</dd></div>
            <div><dt>Syllabus</dt><dd>Kerala State Syllabus</dd></div>
            <div><dt>Core subjects</dt><dd>Computer Science &amp; Mathematics</dd></div>
          </dl>
          <a
            className="button-primary"
            href="/#projects"
          >
            View Projects <ArrowUpRight size={15} />
          </a>
        </aside>
      </section>

      <footer className="site-footer page-gutter">
        <Link href="/#home" className="footer-mark">AQ<span>.</span></Link>
        <p>© {new Date().getFullYear()} Aquin Anil</p>
        <p>Kerala, India</p>
      </footer>
    </main>
  )
}
