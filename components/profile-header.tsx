'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { BrandLogo } from '@/components/brand-logo'
import { siteConfig } from '@/lib/site-config'

export function ProfileHeader() {
  const reduceMotion = useReducedMotion()

  return (
    <header className="profile-header">
      <motion.div
        className="logo-reveal"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        <BrandLogo />
      </motion.div>
      <motion.div
        className="profile-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12 }}
      >
        <h1>{siteConfig.name}</h1>
        <p className="profile-subtitle">{siteConfig.profession} <span aria-hidden="true">·</span> CRO {siteConfig.cro}</p>
        <span className="silver-divider" aria-hidden="true" />
        <p className="profile-tagline">Cada sorriso, uma história.</p>
      </motion.div>
    </header>
  )
}
