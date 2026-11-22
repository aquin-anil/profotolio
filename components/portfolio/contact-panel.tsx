'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { PORTFOLIO_DATA } from '@/app/portfolio-data'

export function ContactPanel() {
  const [copied, setCopied] = useState(false)
  const email = PORTFOLIO_DATA.personal.email

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return <div className="contact-panel">
    <div className="contact-copy">
      <p className="eyebrow">07 / SAY HELLO</p>
      <h2 id="contact-heading">Have an idea?<br /><em>Let&apos;s make it real.</em></h2>
      <p>Interested in technology, software, or building something meaningful? Get in touch.</p>
    </div>
    <div className="contact-details">
      <div className="contact-email-row">
        <Mail size={18} aria-hidden="true" />
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check size={17} /> : <Copy size={16} />}</button>
      </div>
      <div className="contact-socials">
        <a href={PORTFOLIO_DATA.personal.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        <a href={PORTFOLIO_DATA.personal.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
      </div>
      <p className="contact-location">{PORTFOLIO_DATA.personal.location} <span>·</span> {PORTFOLIO_DATA.personal.availability}</p>
    </div>
  </div>
}
