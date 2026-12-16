import { AboutSection } from '@/components/landing/about-section'
import { FaqSection } from '@/components/landing/faq-section'
import { HeroSection } from '@/components/landing/hero-section'
import { LocationContactSection } from '@/components/landing/location-contact-section'
import { ServicesSection } from '@/components/landing/services-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'
import { TestimonialsSection } from '@/components/landing/testimonials-section'
import { WhatsAppFloatingButton } from '@/components/landing/whatsapp-floating-button'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
        <LocationContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloatingButton />
    </>
  )
}
