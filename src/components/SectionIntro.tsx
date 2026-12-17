import type { ReactNode } from 'react'

export function SectionIntro({ kicker, title, subtitle, children }: { kicker: string; title: string; subtitle?: string; children?: ReactNode }) {
  return <div className="section-heading reveal"><div><p className="section-kicker">{kicker}</p>{children}</div><div><h2 className="section-title">{title}</h2>{subtitle && <p className="section-subtitle">{subtitle}</p>}</div></div>
}
