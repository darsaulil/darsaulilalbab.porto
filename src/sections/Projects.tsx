import { useEffect, useRef } from 'react'
import type { Copy } from '../translations'
import { projects } from '../data/portfolio'
import { ProjectPreview } from '../components/ProjectPreview'
import { SectionIntro } from '../components/SectionIntro'

function ProjectRow({ project, index, t }: { project: typeof projects[number]; index: number; t: Copy }) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) { node?.classList.add('is-visible'); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('is-visible'); observer.unobserve(node) }
    }, { threshold: 0.14 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const reverse = index % 2 === 1
  return <article ref={ref} className={`project-row reveal ${reverse ? 'is-reverse' : ''}`} style={{ transitionDelay: `${index * 80}ms` }}>
    <div className="project-media"><ProjectPreview tone={project.tone} label={t.projects.captions[index] || project.name} image={project.image} /></div>
    <div className="project-meta">
      <div className="project-topline"><span className="project-index">0{index + 1}</span><span className={`status status--${project.status === 'Completed' ? 'done' : 'dev'}`}>{t.status[project.status]}</span></div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tech-list">{project.technology.map((tech) => <span key={tech}>{tech}</span>)}</div>
      <div className="project-links">{project.liveDemo ? <a className="project-cta" href={project.liveDemo} target="_blank" rel="noreferrer">{t.projects.live}</a> : <span className="link-muted">In development</span>}{project.documentation && <span className="link-muted">{t.projects.docs}</span>}</div>
    </div>
  </article>
}

export function Projects({ t }: { t: Copy }) {
  return <section id="projects" className="section projects-section"><div className="container"><SectionIntro kicker={t.projects.kicker} title={t.projects.title} subtitle={t.projects.subtitle} /><div className="projects-showcase">{projects.map((project, index) => <ProjectRow key={project.name} project={project} index={index} t={t} />)}</div></div></section>
}
