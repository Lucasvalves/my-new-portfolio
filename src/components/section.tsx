import type { ReactNode } from 'react'

export function Section({
  id,
  index,
  title,
  children
}: {
  id: string
  index: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="border-rule scroll-mt-24 border-t px-6 py-20 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 flex items-baseline gap-4">
          <span className="text-accent font-mono text-xs">{index}</span>
          <h2 className="font-serif text-4xl tracking-tight lg:text-5xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}

export function MonoLabel({
  children,
  className = ''
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`text-muted font-mono text-[11px] tracking-wider uppercase ${className}`}
    >
      {children}
    </span>
  )
}
