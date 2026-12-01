'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { Language } from '@/locales'
import { getTranslation } from '@/locales'
import { Section } from './section'
import { Reveal } from './reveal'

interface ContactSectionProps {
  language: Language
}

export function ContactSection({ language }: ContactSectionProps) {
  const t = getTranslation(language)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable: the mailto link above still works
    }
  }

  const links = [
    {
      label: t.contact.linkedin,
      href: 'https://www.linkedin.com/in/lucasvelosoalves/'
    },
    { label: t.contact.github, href: 'https://github.com/Lucasvalves' },
    { label: t.contact.whatsapp, href: 'https://wa.me/5571996579989' },
    { label: t.contact.cv, href: t.hero.linkToCV }
  ]

  return (
    <Section id="contact" index="04" title={t.contact.title}>
      <Reveal>
        <p className="text-muted max-w-xl text-lg leading-relaxed">
          {t.contact.text}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${t.contact.email}`}
            className="link-draw font-serif text-3xl tracking-tight break-all sm:text-4xl lg:text-5xl"
          >
            {t.contact.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="border-rule text-muted hover:border-ink hover:text-ink inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs transition-colors"
          >
            {copied ? (
              <Check className="text-accent h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? t.contact.copied : t.contact.copy}
          </button>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
