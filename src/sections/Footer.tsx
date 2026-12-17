import type { Copy } from '../translations'

export function Footer({ t }: { t: Copy }) { return <footer className="site-footer"><div className="container footer-inner"><span className="footer-mark">DUA</span><p>{t.footer}</p><span className="footer-year">© 2026</span></div></footer> }
