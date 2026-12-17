import { useRef, type MouseEvent } from 'react'

export function ProjectPreview({ tone, label, image }: { tone: string; label: string; image?: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8
    el.style.setProperty('--px', `${x}px`)
    el.style.setProperty('--py', `${y}px`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
  }
  return <div ref={ref} className={`project-preview preview-${tone}`} aria-label={label} onMouseMove={onMove} onMouseLeave={onLeave}>{image ? <img className="project-preview-image" src={image} alt={label} loading="lazy" /> : <><span className="preview-window"><i /><i /><i /></span><span className="preview-mark">{tone === 'coffee' ? 'COFFEE' : tone === 'sand' ? '01+01' : tone === 'blue' ? 'ESP32' : 'TASKS'}</span><span className="preview-stamp">{label}</span></>}</div>
}
