import { AnimatedBackground } from '@/components/animated-background'
import { SiteFooter } from '@/components/footer'
import { LinkCards } from '@/components/link-card'
import { ProfileHeader } from '@/components/profile-header'

export default function HomePage() {
  return (
    <main className="page-shell home-shell">
      <AnimatedBackground />
      <div className="content-frame">
        <ProfileHeader />
        <LinkCards />
        <SiteFooter />
      </div>
    </main>
  )
}
