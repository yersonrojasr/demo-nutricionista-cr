'use client'

import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FadeUp } from '@/components/landing/motion-primitives'
import { SectionHeading } from '@/components/landing/section-heading'
import { FAQ_ITEMS } from '@/lib/landing-content'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="scroll-mt-16 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <FadeUp>
          <SectionHeading
            id="faq-titulo"
            eyebrow="FAQ"
            title="Preguntas frecuentes"
            description="Respuestas rápidas a las dudas más comunes antes de tu primera consulta."
            centered
          />
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index
              const panelId = `faq-panel-${index}`

              return (
                <div key={item.question} className="px-5 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-sm py-5 text-left font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 leading-relaxed text-muted-foreground">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
