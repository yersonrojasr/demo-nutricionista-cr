import { BRAND_NAME } from '@/lib/landing-content'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="font-serif text-base font-semibold text-foreground">
          {BRAND_NAME} | Nutrición &amp; Bienestar
        </p>
        <p>© {currentYear}. Todos los derechos reservados.</p>
        <p className="max-w-md">
          Demo ilustrativa de diseño web one-page para Fali Digital. Los datos, reseñas y credenciales son de ejemplo.
        </p>
      </div>
    </footer>
  )
}
