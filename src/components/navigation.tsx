'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import type { Language } from '@/locales'
import { getTranslation } from '@/locales'

interface NavigationProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

const SECTIONS = ['profile', 'work', 'cases', 'stack', 'contact'] as const

export function Navigation({ language, onLanguageChange }: NavigationProps) {
  const t = getTranslation(language)
  const [active, setActive] = useState<string>('profile')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    )
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable: the choice just won't persist
    }
  }

  const controls = (
    <div className="flex items-center gap-4 font-mono text-xs">
      <div role="group" aria-label={t.nav.language} className="flex gap-2">
        {(['en', 'pt'] as const).map((lang) => (
          <button
            key={lang}
            type="button"
            onClick={() => onLanguageChange(lang)}
            aria-pressed={language === lang}
            className={`uppercase transition-colors ${
              language === lang ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
        className="text-muted hover:text-ink transition-colors"
      >
        {theme === 'dark' ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop: fixed index rail */}
      <nav
        aria-label="Sections"
        className="border-rule fixed inset-y-0 left-0 hidden w-60 flex-col justify-between border-r px-8 py-10 lg:flex"
      >
        <div>
          <a href="#profile" className="font-serif text-2xl">
            Lucas Veloso
          </a>
          <p className="text-muted mt-2 font-mono text-[11px] leading-relaxed">
            {t.nav.status}
          </p>
          <ul className="mt-12 space-y-3 font-mono text-xs">
            {SECTIONS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`flex items-center gap-3 transition-colors ${
                    active === id ? 'text-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className={`h-px bg-current transition-all duration-300 ${
                      active === id ? 'w-6' : 'w-2'
                    }`}
                  />
                  <span>{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {controls}
      </nav>

      {/* Mobile: compact top bar */}
      <header className="border-rule bg-paper/90 sticky top-0 z-40 border-b backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-6 py-3">
          <a href="#profile" className="font-serif text-xl">
            Lucas Veloso
          </a>
          {controls}
        </div>
        <nav
          aria-label="Sections"
          className="flex gap-5 overflow-x-auto px-6 pb-3 font-mono text-xs whitespace-nowrap"
        >
          {SECTIONS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={
                active === id ? 'text-accent' : 'text-muted hover:text-ink'
              }
            >
              {String(i + 1).padStart(2, '0')} {t.nav[id]}
            </a>
          ))}
        </nav>
      </header>
    </>
  )
}
