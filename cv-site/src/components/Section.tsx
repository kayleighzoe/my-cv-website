import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  icon: ReactNode
  tone: 'tinted' | 'white'
  children: ReactNode
}

export function Section({ id, title, icon, tone, children }: SectionProps) {
  return (
    <section id={id} className={tone === 'tinted' ? 'bg-blue-50' : 'bg-white'}>
      <div className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="mb-6 inline-flex items-center gap-2 border-b-2 border-blue-900 pb-1 text-2xl font-bold text-blue-900">
          {icon}
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}