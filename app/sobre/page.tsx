import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react'
import { AnimatedBackground } from '@/components/animated-background'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

const sections = [
  { title: 'Apresentação', icon: Sparkles, value: siteConfig.professionalInfo.presentation },
  { title: 'Formação acadêmica', icon: GraduationCap, value: siteConfig.professionalInfo.education },
  { title: 'Atendimento', icon: HeartHandshake, value: siteConfig.professionalInfo.care },
]

function PendingInfo() {
  return <p className="about-placeholder">Informações oficiais serão adicionadas em breve.</p>
}

export default function AboutPage() {
  return (
    <main className="page-shell about-shell">
      <AnimatedBackground />
      <div className="about-frame">
        <Link href="/" className="back-link"><ArrowLeft aria-hidden="true" /> Voltar ao início</Link>
        <header className="about-header">
          <div className="about-logo">
            <Image src="/images/dr-edu-logo.png" alt="Logotipo do Dr. Edu Mourão" fill sizes="96px" />
          </div>
          <p className="eyebrow">Conheça o profissional</p>
          <h1>{siteConfig.name}</h1>
          <p className="profile-subtitle">{siteConfig.profession} <span aria-hidden="true">·</span> CRO {siteConfig.cro}</p>
        </header>
        <section className="about-photo-placeholder" aria-labelledby="about-photo-title">
          <h2 id="about-photo-title">Fotografia profissional</h2>
          <p>Foto adicionada em breve.</p>
        </section>
        <div className="about-sections">
          {sections.map(({ title, icon: Icon, value }) => (
            <section className="about-section" key={title}>
              <div className="about-section-heading"><Icon aria-hidden="true" /><h2>{title}</h2></div>
              {value ? <p>{value}</p> : <PendingInfo />}
            </section>
          ))}
          <section className="about-section">
            <div className="about-section-heading"><Sparkles aria-hidden="true" /><h2>Qualificações profissionais</h2></div>
            {siteConfig.professionalInfo.qualifications ? <p>{siteConfig.professionalInfo.qualifications}</p> : <PendingInfo />}
          </section>
        </div>
        {whatsappUrl ? (
          <a className="about-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Agende sua consulta <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <div className="about-cta about-cta-pending" aria-disabled="true">Agendamento pelo WhatsApp</div>
        )}
      </div>
    </main>
  )
}
