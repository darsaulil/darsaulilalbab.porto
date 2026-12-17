import { useRef, useState } from 'react'
import type { AccordionItem } from '../types'

export function ImageAccordion({ items, compact = false, label }: { items: AccordionItem[]; compact?: boolean; label: string }) {
  const [active, setActive] = useState(0)
  const panelRefs = useRef<Array<HTMLButtonElement | null>>([])
  const keyboardMode = useRef(false)
  const activate = (index: number, focus = false) => {
    setActive(index)
    if (focus) panelRefs.current[index]?.focus()
  }
  return <div className={`image-accordion ${compact ? 'image-accordion--compact' : 'image-accordion--feature'}`} role="group" aria-label={label}>
    {items.map((item, index) => <button key={item.id} ref={(element) => { panelRefs.current[index] = element }} type="button" className={`accordion-panel panel-${item.tone} ${active === index ? 'is-active' : ''}`} onMouseEnter={() => { if (!keyboardMode.current) activate(index) }} onMouseMove={() => { if (keyboardMode.current) { keyboardMode.current = false; activate(index) } }} onMouseDown={() => { keyboardMode.current = false }} onFocus={() => setActive(index)} onClick={() => setActive(index)} onKeyDown={(event) => {
      keyboardMode.current = true
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(index) }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length
        activate(nextIndex, true)
      }
    }} aria-pressed={active === index} aria-label={`${item.title}. ${item.caption}`}>
      {item.image ? <img className="accordion-image" src={item.image} alt={item.title} loading="lazy" /> : <span className="accordion-placeholder"><span>{item.title}</span></span>}
      <span className="accordion-caption"><strong>{item.title}</strong><small>{item.caption}</small></span>
    </button>)}
  </div>
}
