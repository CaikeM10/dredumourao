'use client'

import type { ElementType } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, MapPin, Stethoscope } from 'lucide-react'
import { siteConfig, whatsappUrl } from '@/lib/site-config'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'

type CardItem = {
  title: string
  description: string
  href?: string
  icon: ElementType
  external?: boolean
}

const cards: CardItem[] = [
  {
    title: 'Agende sua consulta',
    description: 'Fale diretamente pelo WhatsApp',
    href: whatsappUrl,
    icon: WhatsAppIcon,
    external: true,
  },
  {
    title: 'Conheça quem vai cuidar do seu sorriso',
    description: 'Saiba mais sobre o Dr. Edu',
    href: '/sobre',
    icon: Stethoscope,
  },
  {
    title: 'Como chegar até a clínica',
    description: siteConfig.clinicAddress || 'Localização, rota e endereço',
    href: siteConfig.mapsUrl || undefined,
    icon: MapPin,
    external: true,
  },
]

export function LinkCards() {
  const reduceMotion = useReducedMotion()

  return (
    <nav className="link-list" aria-label="Links principais">
      {cards.map((card, index) => {
        const Icon = card.icon
        const contents = (
          <>
            <span className="icon-tile" aria-hidden="true"><Icon className="link-icon" /></span>
            <span className="card-separator" aria-hidden="true" />
            <span className="card-copy">
              <span className="card-title">{card.title}</span>
              <span className="card-description">{card.description}</span>
            </span>
            <ChevronRight className="card-chevron" aria-hidden="true" />
          </>
        )
        const className = `link-card${index === 0 ? ' link-card-primary' : ''}${card.href ? '' : ' link-card-pending'}`
        const motionProps = reduceMotion ? {} : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.22 + index * 0.1 },
          whileHover: { y: -2 },
          whileTap: { scale: 0.99 },
        }

        return card.href ? (
          <motion.div key={card.title} {...motionProps}>
            <Link
              className={className}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              aria-label={`${card.title}. ${card.description}`}
            >
              {contents}
            </Link>
          </motion.div>
        ) : (
          <motion.div key={card.title} {...motionProps}>
            <button
              type="button"
              className={className}
              aria-label={`${card.title}. ${card.description}. Destino aguardando informação oficial.`}
              disabled
              title="Destino aguardando informação oficial"
            >
              {contents}
            </button>
          </motion.div>
        )
      })}
    </nav>
  )
}
