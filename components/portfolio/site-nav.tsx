'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(pathname === '/about' ? 'about' : 'home')

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname === '/about' ? 'about' : '')
      return
    }
    const sections = ['home', 'projects', 'experience', 'contact']
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.25, 0.5, 1] })
    sections.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/#home" className="wordmark" aria-label="Aquin Anil, home">
          AQ<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={(link.href === '/about' && pathname === '/about') || link.href === `/#${activeSection}` ? 'page' : undefined}
              className={(link.href === '/about' && pathname === '/about') || link.href === `/#${activeSection}` ? 'nav-link active' : 'nav-link'}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <span className="availability"><span aria-hidden="true" />Open to collaborations</span>
          <a className="nav-github" href="https://github.com/aquinanil79-web?tab=repositories" target="_blank" rel="noreferrer" aria-label="Aquin Anil on GitHub">
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link, index) => (
            <Link key={link.label} href={link.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav-index">0{index + 1}</span>{link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <a href="https://github.com/aquinanil79-web?tab=repositories" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            <span className="mobile-nav-index">↗</span>GitHub<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  )
}
