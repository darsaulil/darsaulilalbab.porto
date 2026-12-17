import type { Copy } from '../translations'
import { galleryAccordions } from '../data/portfolio'
import { ImageAccordion } from '../components/ImageAccordion'
import { SectionIntro } from '../components/SectionIntro'

export function Gallery({ t }: { t: Copy }) {
  const localized = galleryAccordions.map((items, i) => items.map((item, j) => ({ ...item, ...(t.gallery.items[i]?.[j] || {}) })))
  return <section id="gallery" className="section gallery-section"><div className="container"><SectionIntro kicker={t.gallery.kicker} title={t.gallery.title} subtitle={t.gallery.subtitle} /><div className="gallery-accordions">{localized.map((items, i) => <div className="gallery-frame reveal" key={i}><ImageAccordion items={items} label={`${t.gallery.title} ${i + 1}`} /></div>)}</div></div></section>
}
