import { siteConfig } from '@/lib/site-config'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="silver-divider footer-divider" aria-hidden="true" />
      <p>Seu sorriso merece cuidado.</p>
      <span>CRO {siteConfig.cro}</span>
    </footer>
  )
}
