import { useRef, type MouseEvent } from 'react'
import { Mail } from 'lucide-react'
import type { Copy } from '../translations'
import { SocialIcon } from '../components/SocialIcon'

export function Hero({ t }: { t: Copy }) {
  const portraitRef = useRef<HTMLDivElement | null>(null)
  const onPortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8
    el.style.setProperty('--px', `${x}px`)
    el.style.setProperty('--py', `${y}px`)
  }
  const onPortraitLeave = () => {
    const el = portraitRef.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
  }
  return <section id="home" className="hero"><div className="hero-grid container"><div className="hero-index">01<span>/</span>08</div><div className="hero-copy"><p className="eyebrow hero-reveal">{t.hero.eyebrow}</p><h1 className="hero-title hero-reveal">{t.hero.title}</h1><p className="hero-tagline hero-reveal">{t.hero.tagline}</p><p className="hero-role hero-reveal">{t.hero.role}</p><p className="hero-intro hero-reveal">{t.hero.intro}</p><div className="hero-actions hero-reveal"><a className="button button--solid" href="#projects">{t.hero.work}</a><a className="button button--solid" href="#contact">{t.hero.contact}</a></div><div className="hero-socials hero-reveal"><a href="https://github.com/darsaulil" target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon name="github" /></a><a href="https://www.instagram.com/tsudartsa_/" target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon name="instagram" /></a><a href="mailto:ulildrs@gmail.com" aria-label="Email"><Mail size={17} /></a></div></div><div className="hero-visual hero-reveal"><div className="portrait-placeholder" ref={portraitRef} onMouseMove={onPortraitMove} onMouseLeave={onPortraitLeave}><img src="/images/profil.jpg" alt="Darsa Ulil Albab" loading="eager" /></div><div className="visual-note">Curious by default<br /><em>careful by practice</em></div></div></div></section>
}
