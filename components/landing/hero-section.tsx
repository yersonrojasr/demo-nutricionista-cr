'use client'

import { Check, Stethoscope } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'

import {
  fadeUpVariants,
  staggerContainerVariants,
} from '@/components/landing/motion-primitives'
import { WhatsAppIcon } from '@/components/landing/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import { HERO_CONTENT } from '@/lib/landing-content'
import { cn } from '@/lib/utils'
import { DEFAULT_WHATSAPP_URL } from '@/lib/whatsapp'

export function HeroSection() {
  return (
    <section id="inicio" className="scroll-mt-16 bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.p
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
          >
            <Stethoscope aria-hidden="true" className="size-4" />
            {HERO_CONTENT.badge}
          </motion.p>

          <motion.h1
            variants={fadeUpVariants}
            className="font-serif text-4xl leading-tight font-semibold text-balance text-foreground sm:text-5xl lg:text-6xl"
          >
            {HERO_CONTENT.title}
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.ul
            variants={fadeUpVariants}
            className="flex flex-col gap-2 text-base text-foreground"
          >
            {HERO_CONTENT.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-primary" />
                {highlight}
              </li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUpVariants}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <motion.a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5 text-base')}
            >
              <WhatsAppIcon className="size-4.5" />
              Consultar por WhatsApp
            </motion.a>
            <motion.a
              href="#servicios"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5 text-base')}
            >
              Ver servicios
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted"
        >
          <Image
            src={HERO_CONTENT.image.src}
            alt={HERO_CONTENT.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
