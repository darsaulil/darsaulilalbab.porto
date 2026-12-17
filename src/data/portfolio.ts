import type { AccordionItem, Project, SkillGroup } from '../types'

export const projects: Project[] = [
  { name: 'ManajemenTugas.id', status: 'Completed', description: 'A web-based task management application designed to help individuals organize tasks, track deadlines, and monitor productivity.', technology: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL (Neon)'], liveDemo: 'https://manajementugas-one.vercel.app/', documentation: 'Coming Soon', tone: 'ink', image: '/images/proyek_manajemen.png' },
  { name: 'IoT Chicken Drinking Water System', status: 'In Development', description: 'An IoT-based chicken drinking water system designed to monitor water levels and support scheduled cleaning through an electronic control system.', technology: ['ESP32', 'RTC Module', 'Float Switch', 'IoT', 'Electronic Control System'], tone: 'blue', image: '/images/proyek_Iot.png' },
  { name: 'Coffee Shop Landing Page', status: 'Completed', description: 'A simple and responsive landing page concept for a coffee shop.', technology: ['HTML', 'CSS', 'JavaScript'], liveDemo: 'https://darsaulil.github.io/Mylandingpage/', documentation: 'Coming Soon', tone: 'coffee', image: '/images/proyek_coffeshop.png' },
  { name: 'Simple Calculator', status: 'Completed', description: 'A lightweight calculator web application with a simple and functional interface.', technology: ['HTML', 'CSS', 'JavaScript'], liveDemo: 'https://darsaulil.github.io/kalkulator/', documentation: 'Coming Soon', tone: 'sand', image: '/images/proyek_calculator.png' },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Backend', note: 'Currently Learning', items: ['Node.js', 'Express.js', 'PostgreSQL'] },
  { title: 'UI/UX & Design', items: ['UI Design', 'UX Fundamentals', 'Wireframing', 'User Flow', 'Figma', 'Canva'] },
  { title: 'Tools', items: ['Visual Studio Code', 'Git', 'GitHub'] },
  { title: 'Soft Skills', items: ['Leadership', 'Public Speaking', 'Communication', 'Teamwork', 'Problem Solving', 'Team Coordination'] },
]

export const aboutAccordion: AccordionItem[] = [
  { id: 'desk', title: 'A quiet corner', caption: 'Where I slow down and gather my thoughts.', tone: 'desk', image: '/images/about_galeri1.jpg' },
  { id: 'notes', title: 'In the making', caption: 'Small steps that shape how I work.', tone: 'notes', image: '/images/about_galeri2.JPG' },
  { id: 'light', title: 'Things I keep close', caption: 'Familiar pieces of my everyday routine.', tone: 'light', image: '/images/about_galeri3.jpg' },
  { id: 'wireframe', title: 'A moment to pause', caption: 'Taking a breath between the busy parts.', tone: 'build', image: '/images/about_galeri4.jpg' },
]

export const galleryAccordions: AccordionItem[][] = [
  [
    { id: 'g1-1', title: 'A quiet desk', caption: 'Where ideas find their place.', tone: 'build', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g1-2', title: 'Notes in progress', caption: 'Small thoughts, slowly taking shape.', tone: 'shape', image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g1-3', title: 'Learning in light', caption: 'Finding something new in every day.', tone: 'reflect', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g1-4', title: 'A wireframe study', caption: 'Exploring how ideas take form.', tone: 'repeat', image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g1-5', title: 'In between', caption: 'A small pause in the process.', tone: 'desk', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g1-6', title: 'Daily notes', caption: 'Keeping track of what matters.', tone: 'notes', image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80' },
  ],
  [
    { id: 'g2-1', title: 'Open space', caption: 'Room to think and reset.', tone: 'light', image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2-2', title: 'Work in motion', caption: 'Progress, one step at a time.', tone: 'build', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2-3', title: 'Small details', caption: 'Noticing what often gets missed.', tone: 'shape', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2-4', title: 'Quiet focus', caption: 'Staying with one thing a bit longer.', tone: 'reflect', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2-5', title: 'Familiar corner', caption: 'A place to come back to.', tone: 'repeat', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80' },
    { id: 'g2-6', title: 'After hours', caption: 'When the day slows down.', tone: 'desk', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80' },
  ],
]

export const navItems = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'achievements', 'gallery', 'contact'] as const
