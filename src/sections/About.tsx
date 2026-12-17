import type { Copy } from '../translations'
import { aboutAccordion } from '../data/portfolio'
import { ImageAccordion } from '../components/ImageAccordion'
import { SectionIntro } from '../components/SectionIntro'

export function About({ t }: { t: Copy }) {
  const items = aboutAccordion.map((item, i) => ({ ...item, ...(t.about.gallery[i] || {}) }))
  return <section id="about" className="section about-section"><div className="container"><SectionIntro kicker={t.about.kicker} title={t.about.title} subtitle={t.about.current} /><div className="about-layout"><div className="about-lead reveal"><p>{t.about.short}</p><div className="about-rule" /></div><div className="about-body reveal">{t.about.long.split('\n\n').map((part) => <p key={part}>{part}</p>)}</div></div><div className="about-accordion-wrap reveal"><ImageAccordion items={items} compact label="About visual story accordion" /></div></div></section>
}
