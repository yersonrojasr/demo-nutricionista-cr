'use client'

import { Quote } from 'lucide-react'
import { motion } from 'motion/react'

import {
  FadeUp,
  fadeUpVariants,
  staggerContainerVariants,
} from '@/components/landing/motion-primitives'
import { SectionHeading } from '@/components/landing/section-heading'
import { TESTIMONIALS } from '@/lib/landing-content'

export function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className="scroll-mt-16 bg-muted/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <SectionHeading
            id="testimonios-titulo"
            eyebrow="Opiniones"
            title="Lo que dicen las personas que me acompañan"
            description="Reseñas de muestra demostrativa, incluidas solo para ilustrar el diseño."
          />
        </FadeUp>

        <motion.ul
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.li
              key={testimonial.name}
              variants={fadeUpVariants}
              className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6"
            >
              <Quote aria-hidden="true" className="size-7 text-primary" />
              <blockquote className="flex-1 text-base leading-relaxed text-foreground">
                <p>{`“${testimonial.quote}”`}</p>
              </blockquote>
              <footer className="flex flex-col gap-0.5">
                <cite className="font-serif text-base font-semibold text-foreground not-italic">
                  {testimonial.name}
                </cite>
                <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                <span className="mt-1 text-xs font-medium text-primary">Reseña de muestra</span>
              </footer>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
