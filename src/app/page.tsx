'use client'

import { ContactSection } from '@/components/contact-section'
import { ExperienceSection } from '@/components/experience-section'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { Navigation } from '@/components/navigation'
import { ProjectsSection } from '@/components/projects-section'
import { SkillsSection } from '@/components/skills-section'
import { Language } from '@/locales'
import { useEffect, useState } from 'react'

export default function Home() {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <Navigation language={language} onLanguageChange={setLanguage} />
      <main className="lg:pl-60">
        <HeroSection language={language} />
        <ExperienceSection language={language} />
        <ProjectsSection language={language} />
        <SkillsSection language={language} />
        <ContactSection language={language} />
        <Footer language={language} />
      </main>
    </>
  )
}
