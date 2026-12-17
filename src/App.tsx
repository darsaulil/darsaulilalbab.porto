import { useEffect, useMemo, useState } from 'react'
import { Navbar } from './sections/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Education } from './sections/Education'
import { Achievements } from './sections/Achievements'
import { Gallery } from './sections/Gallery'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { copy } from './translations'
import type { Language, Theme } from './types'

function initialTheme(): Theme { const saved = localStorage.getItem('darsa-theme') as Theme | null; return saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') }
function initialLanguage(): Language { return (localStorage.getItem('darsa-language') as Language | null) || 'en' }

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const t = useMemo(() => copy[language], [language])
  useEffect(() => { localStorage.setItem('darsa-language', language); document.documentElement.lang = language }, [language])
  useEffect(() => { localStorage.setItem('darsa-theme', theme); document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('is-visible')); return }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [language])
  return <div className="site-shell"><Navbar t={t} language={language} setLanguage={setLanguage} theme={theme} onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} /><main><Hero t={t} /><About t={t} /><Skills t={t} /><Projects t={t} /><Experience t={t} /><Education t={t} /><Achievements t={t} /><Gallery t={t} /><Contact t={t} /></main><Footer t={t} /></div>
}
