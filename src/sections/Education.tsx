import type { Copy } from '../translations'
import { SectionIntro } from '../components/SectionIntro'

export function Education({ t }: { t: Copy }) {
  return <section id="education" className="section education-section"><div className="container"><SectionIntro kicker={t.education.kicker} title={t.education.title} /><div className="education-list">{t.education.items.map((item, index) => <article className="education-item reveal" key={item.name}><span className="education-index">0{index + 1}</span><div><h3>{item.name}</h3>{item.detail && <p>{item.detail}</p>}</div><time>{item.period}</time></article>)}</div></div></section>
}
