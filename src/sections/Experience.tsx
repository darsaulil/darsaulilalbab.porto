import type { Copy } from '../translations'
import { SectionIntro } from '../components/SectionIntro'

export function Experience({ t }: { t: Copy }) {
  return <section id="experience" className="section experience-section section--tinted"><div className="container"><SectionIntro kicker={t.experience.kicker} title={t.experience.title} subtitle={t.experience.subtitle} /><div className="timeline">{t.experience.items.map((item, index) => <article className="timeline-item reveal" key={item.role}><div className="timeline-marker">0{index + 1}</div><div className="timeline-period">{item.period}</div><div className="timeline-content"><h3>{item.role}</h3><p>{item.text}</p></div></article>)}</div></div></section>
}
