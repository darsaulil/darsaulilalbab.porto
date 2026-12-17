import { Moon, Sun } from 'lucide-react'
import type { Theme } from '../types'

export function ThemeToggle({ theme, onToggle, label }: { theme: Theme; onToggle: () => void; label: string }) {
  return <button className="icon-button" type="button" onClick={onToggle} aria-label={label} title={label}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button>
}
