import type { Copy } from '../translations'
import { skillGroups } from '../data/portfolio'
import { SectionIntro } from '../components/SectionIntro'

export function Skills({ t }: { t: Copy }) {
  return <section id="skills" className="section skills-section section--tinted"><div className="container"><SectionIntro kicker={t.skills.kicker} title={t.skills.title} subtitle={t.skills.subtitle} /><div className="skills-list">{skillGroups.map((group, index) => <div className="skill-row reveal" key={group.title}><div className="skill-number">0{index + 1}</div><div className="skill-name"><h3>{group.title}</h3>{group.note && <span>{group.note}</span>}</div><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div></section>
}
