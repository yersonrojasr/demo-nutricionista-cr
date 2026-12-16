'use client'

import { Award, Check } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'

import {
  FadeUp,
  fadeUpVariants,
  staggerContainerVariants,
} from '@/components/landing/motion-primitives'
import { SectionHeading } from '@/components/landing/section-heading'
import { ABOUT_CONTENT } from '@/lib/landing-content'

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-titulo"
      className="scroll-mt-16 bg-muted/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeUp className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={ABOUT_CONTENT.image.src}
              alt={ABOUT_CONTENT.image.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </FadeUp>

          <FadeUp delay={0.08} className="flex flex-col gap-8">
            <SectionHeading
              id="sobre-mi-titulo"
              eyebrow="Sobre mí"
              title="Acompañamiento cercano y una metodología clara"
            />

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ABOUT_CONTENT.bio}
            </p>

            <div className="flex flex-col gap-3">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
                <Award aria-hidden="true" className="size-5 text-primary" />
                Formación
                <span className="text-sm font-normal text-muted-foreground">(datos de ejemplo)</span>
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-foreground sm:text-base">
                {ABOUT_CONTENT.credentials.map((credential) => (
                  <li key={credential} className="flex items-start gap-2">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                    {credential}
                  </li>
                ))}
              </ul>
            </div>

            <motion.ul
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {ABOUT_CONTENT.keyPoints.map((point) => {
                const Icon = point.icon
                return (
                  <motion.li
                    key={point.title}
                    variants={fadeUpVariants}
                    className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4"
                  >
                    <Icon aria-hidden="true" className="size-6 text-primary" />
                    <p className="font-medium text-foreground">{point.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                  </motion.li>
                )
              })}
            </motion.ul>
          </FadeUp>
        </div>

        <div className="mt-16 flex flex-col gap-8">
          <FadeUp>
            <h3 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              Mi metodología en tres pasos
            </h3>
          </FadeUp>
          <motion.ol
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="grid gap-6 md:grid-cols-3"
          >
            {ABOUT_CONTENT.methodology.map((step, index) => (
              <motion.li
                key={step.title}
                variants={fadeUpVariants}
                className="flex flex-col gap-3 border-t-2 border-primary pt-5"
              >
                <span className="text-sm font-semibold text-primary">Paso {index + 1}</span>
                <p className="font-serif text-xl font-semibold text-foreground">{step.title}</p>
                <p className="leading-relaxed text-muted-foreground">{step.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
