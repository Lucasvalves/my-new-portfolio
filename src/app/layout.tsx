import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { CustomSnackbarProvider } from '@/providers/custom-snackbar-provider'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '700']
})

export const metadata: Metadata = {
  title: 'Lucas Veloso | Full-Stack Software Engineer',
  description:
    'Portfolio of Lucas Veloso, Full-Stack Software Engineer building scalable web systems, APIs and integrations with React, Next.js, Node.js, TypeScript and AI'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logomarca.svg" />
      </head>
      <body className={`${poppins.variable} antialiased`}>
        <CustomSnackbarProvider>{children}</CustomSnackbarProvider>
      </body>
    </html>
  )
}
