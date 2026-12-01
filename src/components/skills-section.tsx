'use client'

import type { Language } from '@/locales'
import { getTranslation } from '@/locales'
import { MonoLabel, Section } from './section'
import { Reveal } from './reveal'

interface SkillsSectionProps {
  language: Language
}

export function SkillsSection({ language }: SkillsSectionProps) {
  const t = getTranslation(language)

  return (
    <Section id="stack" index="03" title={t.stack.title}>
      <Reveal>
        <dl className="border-rule border-b">
          {t.stack.groups.map((group) => (
            <div
              key={group.label}
              className="border-rule grid gap-x-8 gap-y-2 border-t py-5 md:grid-cols-[12rem_1fr]"
            >
              <dt>
                <MonoLabel>{group.label}</MonoLabel>
              </dt>
              <dd className="text-[15px] leading-relaxed">
                {group.items.join(' · ')}
                {'evidence' in group && group.evidence && (
                  <a
                    href={group.evidence.href}
                    className="link-draw text-accent ml-3 font-mono text-xs whitespace-nowrap"
                  >
                    {t.stack.evidenceLabel}: {group.evidence.label} →
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-20 grid gap-16 md:grid-cols-2">
        <Reveal>
          <h3 className="font-serif text-2xl tracking-tight">
            {t.stack.educationTitle}
          </h3>
          <ul className="border-rule mt-6 border-b">
            {t.stack.education.map((item) => (
              <li key={item.degree} className="border-rule border-t py-4">
                <p>{item.degree}</p>
                <p className="text-muted mt-1 text-sm">{item.school}</p>
                <MonoLabel className="mt-2 block">{item.period}</MonoLabel>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <h3 className="font-serif text-2xl tracking-tight">
            {t.stack.certificationsTitle}
          </h3>
          <ul className="border-rule mt-6 border-b">
            {t.stack.certifications.map((item) => (
              <li key={item.name} className="border-rule border-t py-4">
                <p>{item.name}</p>
                <p className="text-muted mt-1 text-sm">
                  {item.issuer}
                  {item.detail && ` — ${item.detail}`}
                </p>
                <MonoLabel className="mt-2 block">{item.period}</MonoLabel>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
