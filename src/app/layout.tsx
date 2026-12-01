import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'

const sans = Geist({ variable: '--f-sans', subsets: ['latin'] })
const mono = Geist_Mono({ variable: '--f-mono', subsets: ['latin'] })
const serif = Instrument_Serif({
  variable: '--f-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic']
})

export const metadata: Metadata = {
  title: 'Lucas Veloso | Full-Stack Software Engineer',
  description:
    'Portfolio of Lucas Veloso, Full-Stack Software Engineer building scalable web systems, APIs and integrations with React, Next.js, Node.js, TypeScript and AI'
}

// Light is the default; only an explicit choice stored by the toggle switches to dark.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logomarca.svg" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
        {children}
      </body>
    </html>
  )
}
