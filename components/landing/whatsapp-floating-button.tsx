'use client'

import { motion } from 'motion/react'

import { WhatsAppIcon } from '@/components/landing/whatsapp-icon'
import { DEFAULT_WHATSAPP_URL } from '@/lib/whatsapp'

export function WhatsAppFloatingButton() {
  return (
    <motion.a
      href={DEFAULT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.3, ease: 'easeOut' }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-4 bottom-4 z-50 inline-flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
    </motion.a>
  )
}
