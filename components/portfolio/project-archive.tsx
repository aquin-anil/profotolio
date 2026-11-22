'use client'

import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Search, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/app/portfolio-data'

type Project = (typeof PORTFOLIO_DATA.projects)[number]
const categories = ['All work', ...new Set(PORTFOLIO_DATA.projects.map((project) => project.category))]

function ProjectStudy({ project, index }: { project: Project; index: number }) {
  const palettes = [
    { ink: '#171717', paper: '#E7E5DE', accent: '#315EF7' },
    { ink: '#EDECE5', paper: '#232321', accent: '#D7CEBA' },
    { ink: '#17252A', paper: '#DFE8E6', accent: '#315EF7' },
    { ink: '#27221D', paper: '#E7DFD2', accent: '#9C5B37' },
  ]
  const palette = palettes[index % palettes.length]
  const isInfra = project.category.includes('Minecraft')
  const isAI = project.category.includes('AI')
  const motif = isInfra ? 'NETWORK / 03' : isAI ? 'PROMPT / RESPONSE' : project.category.toUpperCase()

  return (
    <div
      role="img"
      className={`project-study study-${index % 4}`}
      style={{ backgroundColor: palette.paper, color: palette.ink, '--study-accent': palette.accent } as CSSProperties}
      aria-label={`Conceptual visual study for ${project.title}; not a product screenshot`}
    >
      <div className="study-topline"><span>AQ / FIELD NOTES</span><span>{String(index + 1).padStart(2, '0')} — {motif}</span></div>
      {isInfra ? (
        <div className="study-network" aria-hidden="true"><span>PROXY</span><i /><span>LOBBY</span><i /><span>WORLD</span><i /><span>COMMUNITY</span></div>
      ) : isAI ? (
        <div className="study-chat" aria-hidden="true"><span className="study-label">{project.title.toUpperCase()}</span><span className="study-chat-line" /><span className="study-chat-line short" /><span className="study-chat-reply">A clearer way to find the useful signal.</span></div>
      ) : (
        <div className="study-browser" aria-hidden="true"><div className="study-browser-bar"><i /><i /><i /><span>{project.title.toLowerCase().replaceAll(' ', '-')}</span></div><div className="study-browser-body"><span className="study-label">{motif}</span><strong>{project.title}</strong><span className="study-browser-rule" /><span className="study-browser-rule short" /><b>{String(index + 1).padStart(2, '0')}</b></div></div>
      )}
      <span className="study-caption">ILLUSTRATIVE STUDY · NOT A PRODUCT SCREENSHOT</span>
    </div>
  )
}

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-dialog">
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Close project details"><X size={18} /></button>
        <p className="eyebrow">{project.category} <span>/</span> {project.status}</p>
        <h3 id="project-dialog-title">{project.title}</h3>
        <p className="dialog-description">{project.longDescription || project.description}</p>
        {project.highlights?.length ? <ul className="dialog-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul> : null}
        <div className="dialog-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-link">Visit live project <ArrowUpRight size={16} /></a> : <p className="dialog-note">No live preview is configured for this project yet.</p>}
      </section>
    </div>
  )
}

export function ProjectArchive() {
  const [category, setCategory] = useState('All work')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Project | null>(null)
  const visibleProjects = useMemo(() => PORTFOLIO_DATA.projects.filter((project) => {
    const matchesCategory = category === 'All work' || project.category === category
    const haystack = [project.title, project.description, project.category, ...project.technologies].join(' ').toLowerCase()
    return matchesCategory && haystack.includes(query.trim().toLowerCase())
  }), [category, query])

  return (
    <>
      <div className="archive-controls">
        <div className="filter-list" aria-label="Filter projects by category">
          {categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'filter-chip selected' : 'filter-chip'}>{item}</button>)}
        </div>
        <label className="project-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive" /><button type="button" onClick={() => setQuery('')} aria-label="Clear project search" hidden={!query}><X size={15} /></button></label>
      </div>
      {visibleProjects.length ? <div className="project-grid">
        {visibleProjects.map((project, index) => <article className="project-card" key={project.id}>
          <ProjectStudy project={project} index={PORTFOLIO_DATA.projects.indexOf(project)} />
          <div className="project-copy">
            <div className="project-meta"><span>{String(PORTFOLIO_DATA.projects.indexOf(project) + 1).padStart(2, '0')} / {project.category}</span><span className={project.status === 'Live' ? 'status-live' : 'status-quiet'}>{project.status}</span></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            <div className="project-actions">
              <button type="button" className="text-link" onClick={() => setSelected(project)}>Read project notes <ArrowDownRight size={16} /></button>
              {project.demoUrl && <a className="project-live-link" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} live project`}><ArrowUpRight size={17} /></a>}
            </div>
          </div>
        </article>)}
      </div> : <div className="empty-results"><p>No projects match those filters.</p><button type="button" onClick={() => { setCategory('All work'); setQuery('') }}>Reset search <X size={14} /></button></div>}
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

export function CodeNotebook() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const current = PORTFOLIO_DATA.codeSnippets[activeIndex]
  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }
  return <div className="code-notebook">
    <div className="notebook-top"><span>WORKING NOTES <i aria-hidden="true" /></span><span>01 — 03</span></div>
    <div className="notebook-tabs" role="group" aria-label="Choose a code example">
      {PORTFOLIO_DATA.codeSnippets.map((snippet, index) =>         <button type="button" aria-pressed={activeIndex === index} key={snippet.id} onClick={() => { setActiveIndex(index); setCopied(false) }}>{snippet.label}</button>)}
    </div>
    <div className="notebook-code-head"><span>{current.title}</span><button type="button" onClick={copySnippet} aria-label="Copy code example">{copied ? <Check size={15} /> : 'COPY'}</button></div>
    <pre><code>{current.code}</code></pre>
    <p className="notebook-caption">Small studies in systems, interfaces, and infrastructure.</p>
  </div>
}
