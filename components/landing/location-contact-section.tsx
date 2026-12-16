'use client'

import { ArrowUpRight, Mail, Phone } from 'lucide-react'

import { FadeUp } from '@/components/landing/motion-primitives'
import { SectionHeading } from '@/components/landing/section-heading'
import {
  CONTACT_DETAILS,
  MAP_CONFIG,
  MODALITIES,
  OPENING_HOURS,
  SOCIAL_LINKS,
} from '@/lib/landing-content'

export function LocationContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="scroll-mt-16 bg-muted/60 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <FadeUp className="flex flex-col gap-8">
          <SectionHeading
            id="contacto-titulo"
            eyebrow="Ubicación y contacto"
            title="Atención presencial y virtual"
            description="Elige la modalidad que prefieras. Puedes escribirme cuando quieras para coordinar tu cita."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {MODALITIES.map((modality) => {
              const Icon = modality.icon
              return (
                <article
                  key={modality.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5"
                >
                  <Icon aria-hidden="true" className="size-6 text-primary" />
                  <h3 className="font-serif text-lg font-semibold text-foreground">{modality.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{modality.description}</p>
                </article>
              )
            })}
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-lg font-semibold text-foreground">Horario de atención</h3>
              <ul className="flex flex-col gap-2 text-sm text-foreground">
                {OPENING_HOURS.map((slot) => (
                  <li key={slot.days} className="flex justify-between gap-4 border-b border-border pb-2">
                    <span>{slot.days}</span>
                    <span className="text-muted-foreground">{slot.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-serif text-lg font-semibold text-foreground">Contacto</h3>
              <ul className="flex flex-col gap-3 text-sm text-foreground">
                <li>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="flex items-center gap-2 rounded-sm transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    <Phone aria-hidden="true" className="size-4 text-primary" />
                    {CONTACT_DETAILS.phoneLabel}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="flex items-center gap-2 rounded-sm break-all transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    {CONTACT_DETAILS.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-lg font-semibold text-foreground">Redes sociales</h3>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-sm text-sm text-foreground transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    <span>
                      <span className="font-medium">{social.label}</span>
                      <span className="text-muted-foreground"> · {social.handle}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="flex flex-col gap-3">
          <iframe
            title="Mapa de ubicación del consultorio en Escazú, San José, Costa Rica"
            src={MAP_CONFIG.embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-2xl border border-border sm:h-[28rem]"
          />
          <a
            href={MAP_CONFIG.viewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:underline"
          >
            Ver mapa más grande
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </FadeUp>
      </div>
    </section>
  )
}
