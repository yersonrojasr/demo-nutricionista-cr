'use client'

import { Check, Clock, MapPin } from 'lucide-react'
import { motion } from 'motion/react'

import {
  FadeUp,
  fadeUpVariants,
  staggerContainerVariants,
} from '@/components/landing/motion-primitives'
import { SectionHeading } from '@/components/landing/section-heading'
import { WhatsAppIcon } from '@/components/landing/whatsapp-icon'
import { buttonVariants } from '@/components/ui/button'
import { SERVICES, type Service } from '@/lib/landing-content'
import { cn } from '@/lib/utils'
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_URL } from '@/lib/whatsapp'

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon
  const whatsappUrl = buildWhatsAppUrl(`Hola, quisiera consultar por ${service.title}`)

  return (
    <motion.article
      variants={fadeUpVariants}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon aria-hidden="true" className="size-6" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-serif text-xl font-semibold text-foreground">{service.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      </div>

      <div className="flex flex-col gap-2 text-sm text-foreground">
        <p className="flex items-center gap-2">
          <Clock aria-hidden="true" className="size-4 shrink-0 text-primary" />
          {service.duration}
        </p>
        <p className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
          {service.modality}
        </p>
      </div>

      <ul className="flex flex-col gap-2 text-sm text-foreground">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={cn(buttonVariants({ variant: 'outline' }), 'mt-auto h-10 w-full')}
      >
        <WhatsAppIcon className="size-4 text-primary" />
        Consultar por WhatsApp
      </motion.a>
    </motion.article>
  )
}

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-titulo"
      className="scroll-mt-16 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <SectionHeading
            id="servicios-titulo"
            eyebrow="Servicios"
            title="Elige el acompañamiento que necesitas"
            description="Cada servicio incluye una atención personalizada. Escríbeme por WhatsApp para resolver dudas antes de agendar."
          />
        </FadeUp>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        <FadeUp delay={0.1}>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            ¿No sabes cuál elegir?{' '}
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Escríbeme y te oriento
            </a>
            .
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
