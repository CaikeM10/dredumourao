'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="ambient-background" aria-hidden="true">
      <svg className="metal-curves" viewBox="0 0 1440 1000" preserveAspectRatio="none">
        <defs>
          <linearGradient id="silver-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#777" stopOpacity="0.08" />
            <stop offset="0.48" stopColor="#f5f5f3" stopOpacity="0.8" />
            <stop offset="0.62" stopColor="#aaa" stopOpacity="0.24" />
            <stop offset="1" stopColor="#f5f5f3" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path d="M-180 330C-20 80 140-16 540-66" />
        <path d="M-180 370C-8 115 150 20 565-35" />
        <path d="M900 1080c360-90 470-270 610-570" />
        <path d="M870 1050c355-88 475-270 615-560" />
        <path d="M840 1020c350-80 480-270 620-550" />
      </svg>
      <div className="tooth-decoration" aria-hidden="true">
        <Image src="/images/decorative-tooth.webp" alt="" fill sizes="(max-width: 700px) 140px, (max-width: 1300px) 20vw, 260px" />
      </div>
      <motion.div
        className="ambient-glow"
        initial={reduceMotion ? false : { opacity: 0.2 }}
        animate={reduceMotion ? undefined : { opacity: [0.2, 0.34, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
