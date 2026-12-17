import { useEffect, useState } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { ThemeToggle } from '../components/ThemeToggle'
import type { Copy } from '../translations'
import type { Language, Theme } from '../types'
import { navItems } from '../data/portfolio'

export function Navbar({ t, language, setLanguage, theme, onThemeToggle }: { t: Copy; language: Language; setLanguage: (value: Language) => void; theme: Theme; onThemeToggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-25% 0px -65% 0px' })
    navItems.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  const go = (id: string) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return <header className="site-header"><div className="nav-shell container"><button className="wordmark" onClick={() => go('home')} aria-label="Back to home"><span>darsaulilalbab</span></button><nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">{navItems.map((id) => <button key={id} className={active === id ? 'is-active' : ''} onClick={() => go(id)}>{t.nav[id]}{active === id && <span />}</button>)}</nav><div className="nav-actions nav-actions--persistent"><button className="language-button" type="button" onClick={() => setLanguage(language === 'en' ? 'id' : 'en')} aria-label={t.language}><span>{language === 'en' ? 'ID' : 'EN'}</span><Globe size={13} /></button><ThemeToggle theme={theme} onToggle={onThemeToggle} label={theme === 'dark' ? t.theme.light : t.theme.dark} /></div><button className="mobile-menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></div></header>
}
