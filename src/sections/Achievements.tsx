import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Copy } from '../translations'
import { SectionIntro } from '../components/SectionIntro'

const certificateImages = ['/images/setif_frontend.png', '/images/setif_ui.png', '/images/setif_storytelling.jpeg', '/images/setif_gemilang.jpeg']

export function Achievements({ t }: { t: Copy }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const artRefs = useRef<Array<HTMLDivElement | null>>([])

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setIsLightboxOpen(true)
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
  }

  const onMove = (index: number) => (e: MouseEvent<HTMLDivElement>) => {
    const el = artRefs.current[index]
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8
    el.style.setProperty('--px', `${x}px`)
    el.style.setProperty('--py', `${y}px`)
  }

  const onLeave = (index: number) => () => {
    const el = artRefs.current[index]
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
  }

  useEffect(() => {
    if (!isLightboxOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLightboxOpen])

  const activeImage = certificateImages[currentImageIndex]
  const activeCaption = t.achievements.captions[currentImageIndex] || t.achievements.items[currentImageIndex] || 'Certificate preview'

  return (
    <>
      <section id="achievements" className="section achievements-section section--tinted">
        <div className="container">
          <SectionIntro kicker={t.achievements.kicker} title={t.achievements.title} subtitle={t.achievements.subtitle} />
          <div className="certificate-grid">
            {t.achievements.items.map((item, index) => (
              <article className="certificate-placeholder reveal" key={item}>
                <div
                  className="certificate-art"
                  ref={(el) => {
                    artRefs.current[index] = el
                  }}
                  onMouseMove={onMove(index)}
                  onMouseLeave={onLeave(index)}
                >
                  {certificateImages[index] ? (
                    <img
                      className="certificate-image"
                      src={certificateImages[index]}
                      alt={t.achievements.captions[index] || item}
                      loading="lazy"
                      onClick={() => openLightbox(index)}
                    />
                  ) : (
                    <>
                      <span>DUA / 0{index + 1}</span>
                      <strong>{t.achievements.placeholder}</strong>
                    </>
                  )}
                </div>
                <h3>{item}</h3>
                <p>{t.achievements.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {isLightboxOpen && activeImage && (
        <div
          className="lightbox-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            &times;
          </button>
          <img
            className="lightbox-image"
            src={activeImage}
            alt={activeCaption}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
