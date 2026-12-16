import {
  Activity,
  ClipboardList,
  HeartPulse,
  type LucideIcon,
  MapPin,
  Stethoscope,
  Users,
  Video,
  Leaf,
  ShieldCheck,
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
] as const

export const BRAND_NAME = 'Dra. Valeria Méndez'

export const HERO_CONTENT = {
  badge: 'Nutrición clínica y bienestar',
  title: 'Hábitos sostenibles para comer bien y sentirte con energía',
  description:
    'Acompañamiento cercano y personalizado para que alimentarte bien forme parte de tu día a día, sin dietas imposibles ni cambios que no puedas sostener.',
  highlights: [
    'Consultas presenciales en Costa Rica y virtuales',
    'Planes adaptados a tu rutina',
    'Seguimiento cercano en cada etapa',
  ],
  image: {
    src: '/images/hero-consulta.png',
    alt: 'Mesa de consulta con verduras frescas, un vaso de agua y un cuaderno de notas',
  },
} as const

export const ABOUT_CONTENT = {
  bio: 'Soy nutricionista con más de 10 años de experiencia acompañando a personas a construir hábitos alimentarios sostenibles. Creo que la mejor dieta es la que puedes mantener en tu vida real.',
  image: {
    src: '/images/sobre-mi.png',
    alt: 'Preparación de comidas saludables sobre una encimera luminosa',
  },
  credentials: [
    'Licenciatura en Nutrición, Universidad Ejemplo',
    'Máster en Nutrición Clínica, Universidad Ejemplo',
    'Certificación en Nutrición Deportiva, Instituto Ejemplo',
  ],
  keyPoints: [
    { icon: ShieldCheck, title: 'Enfoque basado en evidencia', text: 'Recomendaciones claras y respaldadas por la ciencia.' },
    { icon: Users, title: 'Atención cercana', text: 'Un espacio sin juicios para hablar de tus hábitos.' },
    { icon: Leaf, title: 'Cambios sostenibles', text: 'Nada de restricciones extremas: avances que duran.' },
  ],
  methodology: [
    {
      title: 'Evaluación',
      text: 'Revisamos tu historial, tus hábitos, tus medidas y tus objetivos.',
    },
    {
      title: 'Plan personalizado',
      text: 'Diseñamos un plan realista que se adapta a tu estilo de vida y presupuesto.',
    },
    {
      title: 'Seguimiento',
      text: 'Revisamos tus avances y ajustamos el plan juntas en el camino.',
    },
  ],
} as const

export interface Service {
  id: string
  title: string
  duration: string
  modality: string
  description: string
  includes: readonly string[]
  icon: LucideIcon
}

export const SERVICES: readonly Service[] = [
  {
    id: 'consulta-inicial',
    title: 'Consulta inicial de evaluación',
    duration: '60 minutos',
    modality: 'Presencial o virtual',
    description:
      'Primera sesión para conocer tu historia, tus metas y tu punto de partida, con una visión clara de qué sigue.',
    includes: ['Revisión de historial clínico', 'Medidas corporales', 'Recomendaciones iniciales'],
    icon: Stethoscope,
  },
  {
    id: 'plan-personalizado',
    title: 'Plan de alimentación personalizado',
    duration: '45 minutos + entrega digital',
    modality: 'Virtual',
    description:
      'Un plan práctico pensado para tus gustos, tu presupuesto y tus horarios, listo para empezar esa misma semana.',
    includes: ['Menú semanal adaptado', 'Lista de compras', 'Ajustes según tu rutina'],
    icon: ClipboardList,
  },
  {
    id: 'seguimiento-habitos',
    title: 'Seguimiento de hábitos',
    duration: '30 minutos',
    modality: 'Presencial o virtual',
    description:
      'Sesiones de control para revisar tus avances, resolver obstáculos y mantener la constancia a largo plazo.',
    includes: ['Revisión de avances', 'Ajustes del plan', 'Acompañamiento entre sesiones'],
    icon: Activity,
  },
  {
    id: 'nutricion-deportiva',
    title: 'Nutrición deportiva',
    duration: '45 minutos',
    modality: 'Presencial o virtual',
    description:
      'Alimentación pensada para tu entrenamiento, con foco en energía, recuperación e hidratación.',
    includes: ['Plan según tu entrenamiento', 'Hidratación y recuperación', 'Metas de rendimiento'],
    icon: HeartPulse,
  },
]

export const TESTIMONIALS = [
  {
    name: 'María L.',
    role: 'Consulta inicial y plan personalizado',
    quote:
      'Por fin entendí qué comer sin sentirme privada de nada. El plan es realista y las consultas son muy claras.',
  },
  {
    name: 'Carlos R.',
    role: 'Seguimiento de hábitos',
    quote:
      'El seguimiento fue clave. En cada revisión ajustábamos lo necesario y eso me ayudó a mantener la constancia.',
  },
  {
    name: 'Andrea P.',
    role: 'Nutrición deportiva',
    quote:
      'Llegué con muchas dudas y salí con un plan que sí puedo sostener en mi rutina de trabajo y entrenamiento.',
  },
] as const

export const FAQ_ITEMS = [
  {
    question: '¿Cómo agendo una cita?',
    answer:
      'Escríbeme por WhatsApp con el botón de esta página. Te responderé para confirmar la fecha y hora disponibles.',
  },
  {
    question: '¿Las consultas son presenciales o virtuales?',
    answer:
      'Ambas. Las presenciales se realizan en el consultorio y las virtuales por videollamada. Elige la modalidad que mejor se adapte a ti.',
  },
  {
    question: '¿Qué incluye el seguimiento?',
    answer:
      'Una revisión de tus avances, ajustes al plan según tu progreso y acompañamiento entre sesiones para resolver dudas puntuales.',
  },
  {
    question: '¿Cómo coordino el pago?',
    answer:
      'El pago se coordina directamente con la profesional por los medios que te indique al confirmar tu cita. Esta página no procesa pagos.',
  },
  {
    question: '¿En cuánto tiempo responden?',
    answer:
      'Normalmente respondo en menos de 24 horas hábiles, de lunes a viernes.',
  },
] as const

export const MODALITIES: readonly { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Presencial en Costa Rica',
    description:
      'Consultorio en San Rafael de Escazú, San José, Costa Rica (Centro Médico Plaza Roble, consultorio 4). Parqueo disponible.',
    icon: MapPin,
  },
  {
    title: 'Virtual',
    description:
      'Videollamada segura para todo Costa Rica y el exterior. Recibes el enlace al confirmar tu cita.',
    icon: Video,
  },
]

export const OPENING_HOURS = [
  { days: 'Lunes a viernes', hours: '8:00 a. m. – 5:00 p. m.' },
  { days: 'Sábados', hours: '8:00 a. m. – 12:00 p. m.' },
  { days: 'Domingos', hours: 'Cerrado' },
] as const

export const CONTACT_DETAILS = {
  phoneLabel: '+506 0000-0000',
  phoneHref: 'tel:+50600000000',
  email: 'hola@valeriamendez.example',
} as const

export const SOCIAL_LINKS = [
  { label: 'Instagram', handle: '@valeriamendez.nutricion', href: 'https://www.instagram.com/' },
  { label: 'Facebook', handle: 'Dra. Valeria Méndez', href: 'https://www.facebook.com/' },
  { label: 'LinkedIn', handle: 'Valeria Méndez', href: 'https://www.linkedin.com/' },
] as const

export const MAP_CONFIG = {
  embedSrc:
    'https://www.openstreetmap.org/export/embed.html?bbox=-84.1520%2C9.9280%2C-84.1280%2C9.9450&layer=mapnik&marker=9.9367%2C-84.1398',
  viewHref: 'https://www.openstreetmap.org/?mlat=9.9367&mlon=-84.1398#map=16/9.9367/-84.1398',
} as const
