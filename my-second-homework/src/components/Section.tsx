import type { ReactNode } from 'react'

type SectionProps = {
  title: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export function Section({ title, children, footer, className = '' }: SectionProps) {
  return (
    <section className={`section ${className}`}>
      <h2>{title}</h2>
      <div>{children}</div>
      {footer && <div className="section-footer">{footer}</div>}
    </section>
  )
}