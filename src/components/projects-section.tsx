'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Language } from '@/locales'
import { getTranslation } from '@/locales'
import { MonoLabel, Section } from './section'
import { Reveal } from './reveal'

interface ProjectsSectionProps {
  language: Language
}

type RaceCopy = ReturnType<typeof getTranslation>['cases']['race']

function RaceDiagram({ copy }: { copy: RaceCopy }) {
  const [state, setState] = useState<'before' | 'after'>('before')
  const before = state === 'before'

  // Dot positions (% of the track): both calls land together before the fix,
  // and are spaced apart by the timer after it.
  const aLeft = before ? 52 : 28
  const bLeft = before ? 52 : 68

  return (
    <div className="mt-8">
      <div
        role="group"
        aria-label={copy.toggleLabel}
        className="flex gap-4 font-mono text-xs"
      >
        {(['before', 'after'] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={state === key}
            onClick={() => setState(key)}
            className={`border-b pb-1 transition-colors ${
              state === key
                ? 'border-accent text-accent'
                : 'text-muted hover:text-ink border-transparent'
            }`}
          >
            {copy[key]}
          </button>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="border-rule bg-surface relative mt-4 h-28 border"
      >
        {[
          { label: 'fn A', top: '30%' },
          { label: 'fn B', top: '70%' }
        ].map((lane) => (
          <div key={lane.label}>
            <span
              className="text-muted absolute left-3 -translate-y-1/2 font-mono text-[11px]"
              style={{ top: lane.top }}
            >
              {lane.label}
            </span>
            <div
              className="bg-rule absolute right-[10%] left-[18%] h-px"
              style={{ top: lane.top }}
            />
          </div>
        ))}

        <div className="bg-ink absolute top-3 right-[10%] bottom-3 w-px" />
        <span className="bg-surface text-muted absolute top-1 right-[10%] translate-x-1/2 px-1 font-mono text-[10px]">
          API
        </span>

        <span
          className="bg-accent absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left] duration-500 ease-out"
          style={{ left: `${aLeft}%`, top: '30%' }}
        />
        <span
          className="bg-accent absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left] duration-500 ease-out"
          style={{ left: `${bLeft}%`, top: '70%' }}
        />

        <div
          className={`border-ink absolute top-[30%] bottom-[30%] border-l border-dashed transition-opacity duration-300 ${
            before ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ left: '52%' }}
        />
        <span
          className={`bg-surface text-ink absolute -translate-x-1/2 px-1 font-mono text-[10px] transition-opacity duration-300 ${
            before ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ left: '52%', top: '46%' }}
        >
          {copy.collision}
        </span>
        <span
          className={`bg-surface text-accent absolute -translate-x-1/2 -translate-y-1/2 px-1 font-mono text-[10px] transition-opacity duration-300 ${
            before ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ left: '48%', top: '50%' }}
        >
          {copy.wait}
        </span>
      </div>

      <p className="text-muted mt-3 text-sm leading-relaxed" aria-live="polite">
        {before ? copy.beforeCaption : copy.afterCaption}
      </p>
    </div>
  )
}

export function ProjectsSection({ language }: ProjectsSectionProps) {
  const t = getTranslation(language)
  const { cases } = t

  return (
    <Section id="cases" index="02" title={cases.title}>
      <p className="text-muted -mt-6 mb-14 max-w-xl">{cases.intro}</p>

      <div className="space-y-20">
        {cases.items.map((item, index) => (
          <Reveal key={item.title}>
            <article>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <MonoLabel className="text-accent">
                  {cases.caseLabel} {String(index + 1).padStart(2, '0')}
                </MonoLabel>
                <MonoLabel>{item.company}</MonoLabel>
              </div>
              <h3 className="mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-tight lg:text-4xl">
                {item.title}
              </h3>
              <dl className="border-rule mt-8 grid gap-8 border-t pt-8 md:grid-cols-3">
                {[
                  [cases.problemLabel, item.problem],
                  [cases.actionLabel, item.action],
                  [cases.resultLabel, item.result]
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt>
                      <MonoLabel>{label}</MonoLabel>
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
              {index === 1 && <RaceDiagram copy={cases.race} />}
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-28">
        <h3 className="font-serif text-3xl tracking-tight">
          {cases.personalTitle}
        </h3>

        <Reveal className="border-rule mt-10 border-t pt-8">
          <article
            id={cases.flagship.id}
            className="scroll-mt-24 lg:scroll-mt-12"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h4 className="font-serif text-3xl tracking-tight">
                {cases.flagship.name}
              </h4>
              <MonoLabel className="text-accent">
                {cases.flagship.status}
              </MonoLabel>
            </div>
            <p className="text-muted mt-4 max-w-2xl text-[15px] leading-relaxed">
              {cases.flagship.description}
            </p>
            <p className="text-muted mt-6 max-w-2xl font-mono text-xs leading-loose">
              {cases.flagship.technologies.join(' · ')}
            </p>
            <div className="mt-6 flex gap-6 text-sm">
              <a
                href={cases.flagship.linkGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex items-center gap-1 py-1"
              >
                {cases.codeLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={cases.flagship.linkProject}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex items-center gap-1 py-1"
              >
                {cases.liveLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-12">
          <MonoLabel>{cases.othersTitle}</MonoLabel>
          <ul className="border-rule mt-4 border-b">
            {cases.others.map((project) => (
              <li
                key={project.name}
                className="border-rule grid gap-x-8 gap-y-2 border-t py-5 md:grid-cols-[10rem_1fr_auto]"
              >
                <span className="font-serif text-xl">{project.name}</span>
                <span className="text-muted text-sm leading-relaxed">
                  {project.description}
                </span>
                <span className="flex gap-5 text-sm">
                  <a
                    href={project.linkGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw py-1"
                  >
                    {cases.codeLabel}
                  </a>
                  <a
                    href={project.linkProject}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw py-1"
                  >
                    {cases.liveLabel}
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/Lucasvalves?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw mt-6 inline-flex items-center gap-1 py-1 text-sm"
          >
            {cases.allProjects}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
