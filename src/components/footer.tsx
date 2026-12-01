'use client'

import type { Language } from '@/locales'
import { getTranslation } from '@/locales'

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  const t = getTranslation(language)

  return (
    <footer className="border-rule border-t px-6 py-8 sm:px-10 lg:px-16">
      <div className="text-muted mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
        <span>© {new Date().getFullYear()} Lucas Veloso · Salvador, BR</span>
        <a href="#profile" className="link-draw py-1">
          {t.footer.top} ↑
        </a>
      </div>
    </footer>
  )
}
