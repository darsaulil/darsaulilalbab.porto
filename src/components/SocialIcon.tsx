import { siGithub, siInstagram, siThreads } from 'simple-icons'

type SocialName = 'github' | 'instagram' | 'threads'
const icons = { github: siGithub, instagram: siInstagram, threads: siThreads }

export function SocialIcon({ name, size = 17 }: { name: SocialName; size?: number }) {
  const icon = icons[name]
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d={icon.path} transform="scale(.96) translate(.5 .5)" /></svg>
}
