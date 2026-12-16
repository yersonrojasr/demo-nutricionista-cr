const WHATSAPP_NUMBER = '50600000000'

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hola, quisiera consultar por una cita de nutrición',
)
