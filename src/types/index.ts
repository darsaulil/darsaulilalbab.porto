export type Language = 'en' | 'id'
export type Theme = 'light' | 'dark'

export type Project = {
  name: string
  status: 'Completed' | 'In Development'
  description: string
  technology: string[]
  liveDemo?: string
  documentation?: string
  tone: string
  image?: string
}

export type AccordionItem = {
  id: string
  title: string
  caption: string
  tone: string
  image?: string
}

export type SkillGroup = { title: string; note?: string; items: string[] }
