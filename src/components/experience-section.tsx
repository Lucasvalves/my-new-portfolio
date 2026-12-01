'use client'

import type { Language } from '@/locales'
import { getTranslation } from '@/locales'
import { MonoLabel, Section } from './section'
import { Reveal } from './reveal'

interface ExperienceSectionProps {
  language: Language
}

export function ExperienceSection({ language }: ExperienceSectionProps) {
  const t = getTranslation(language)

  return (
    <Section id="work" index="01" title={t.work.title}>
      <div className="border-rule border-b">
        {t.work.roles.map((role, index) => (
          <Reveal key={`${role.company}-${role.period}`} delay={index * 80}>
            <details open={index === 0} className="group border-rule border-t">
              <summary className="grid cursor-pointer gap-x-8 gap-y-4 py-8 md:grid-cols-[10rem_1fr_13rem]">
                <MonoLabel className="pt-1.5 leading-relaxed">
                  {role.period}
                </MonoLabel>
                <div>
                  <h3 className="group-hover:text-accent font-serif text-2xl tracking-tight transition-colors">
                    {role.company}
                  </h3>
                  <p className="text-muted mt-1 text-sm">{role.role}</p>
                  <p className="text-muted mt-0.5 font-mono text-[11px]">
                    {role.place}
                  </p>
                </div>
                <div className="flex items-start justify-between gap-4 md:block">
                  <div>
                    <div className="text-accent font-serif text-3xl tracking-tight tabular-nums">
                      {role.headline.value}
                    </div>
                    <p className="text-muted mt-1 text-xs leading-snug">
                      {role.headline.label}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-muted font-mono text-sm group-open:hidden md:mt-3 md:block"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted hidden font-mono text-sm group-open:block md:mt-3"
                  >
                    −
                  </span>
                </div>
              </summary>
              <ul className="text-muted space-y-3 pb-8 text-[15px] leading-relaxed md:ml-[calc(10rem+2rem)]">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="bg-accent mt-2.5 h-px w-3 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
