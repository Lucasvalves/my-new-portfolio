'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Language } from '@/locales'
import { getTranslation } from '@/locales'
import { MonoLabel } from './section'
import { Reveal, useInView } from './reveal'

interface HeroSectionProps {
  language: Language
}

function Metric({
  prefix,
  value,
  suffix,
  label
}: {
  prefix: string
  value: number
  suffix: string
  label: string
}) {
  const { ref, visible } = useInView<HTMLDivElement>()
  const [shown, setShown] = useState(value)

  useEffect(() => {
    if (!visible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / 900, 1)
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setShown(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, value])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} border-rule border-t pt-4`}
    >
      <div className="font-serif text-4xl tracking-tight tabular-nums">
        <span className="text-accent">{prefix}</span>
        {shown}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-muted mt-2 text-sm leading-snug">{label}</p>
    </div>
  )
}

function TiltPhoto({ src, alt }: { src: string; alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null)

  // The wrapper stays still and measures the pointer; only the inner frame
  // rotates, so the hit area never moves under the cursor.
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current
    if (!frame || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    frame.style.transform = `perspective(800px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`
  }

  const handleLeave = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div
        ref={frameRef}
        className="bg-surface relative h-72 w-56 overflow-hidden transition-transform duration-200 ease-out"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="672px"
          quality={95}
          className="object-cover"
        />
      </div>
    </div>
  )
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = getTranslation(language)

  return (
    <section
      id="profile"
      className="px-6 pt-16 pb-20 sm:px-10 lg:px-16 lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <MonoLabel className="inline-flex items-center gap-2">
            <span className="bg-accent h-1.5 w-1.5 rounded-full" />
            {t.hero.status}
          </MonoLabel>
          <h1 className="mt-8 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="text-muted mt-8 max-w-2xl text-lg leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
            <a
              href={`mailto:${t.contact.email}`}
              className="bg-accent text-on-accent inline-flex items-center gap-2 px-5 py-3 font-medium transition-opacity hover:opacity-90"
            >
              {t.hero.emailButton}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={t.hero.linkToCV}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw py-1"
            >
              {t.hero.downloadCV}
            </a>
            <a
              href="https://www.linkedin.com/in/lucasvelosoalves/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw py-1"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Lucasvalves"
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw py-1"
            >
              GitHub
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {t.hero.metrics.map((metric) => (
            <Metric key={metric.label} {...metric} />
          ))}
        </div>

        <Reveal className="border-rule mt-20 grid gap-10 border-t pt-12 md:grid-cols-[14rem_1fr]">
          <figure className="flex flex-col items-center md:items-start">
            <TiltPhoto src="/new-profile.jpeg" alt={t.profile.photoAlt} />
            <figcaption className="text-muted mt-3 text-center font-mono text-[11px] md:text-left">
              {t.profile.photoCaption}
            </figcaption>
          </figure>
          <div className="space-y-5 text-base leading-relaxed">
            {t.profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
