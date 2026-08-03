export type ProductPage = {
  src: string
  alt: string
  caption: string
}

export type Bonus = {
  title: string
  description: string
  value: string
  cover: string
  visual: 'sos' | 'checklist' | 'night' | 'phrases' | 'map'
}

export type SalesPageConfig = {
  checkoutUrl: string
  appUrl: string
  originalPrice: string
  price: string
  carouselIntervalMs: number
  galleryIntervalMs: number
  vsl: {
    provider: 'vturb'
    videoId: string
    scriptUrl: string
    revealContentAtSeconds: number
  }
  productPages: ProductPage[]
  galleryPages: ProductPage[]
  bonuses: Bonus[]
}

export const salesPageConfig: SalesPageConfig = {
  checkoutUrl: 'https://checkout.payt.com.br/93390971cdc8a8270ec90e0a5cdb23b3',
  appUrl: 'https://app-neutralidade-corporal.lovable.app',
  originalPrice: 'R$ 147',
  price: 'R$ 37,90',
  carouselIntervalMs: 4800,
  galleryIntervalMs: 6000,
  vsl: {
    provider: 'vturb',
    videoId: '6a66bd843eea741324eeac37',
    scriptUrl:
      'https://scripts.converteai.net/ee3539c6-9d17-493b-9d92-108a3674d07b/players/6a66bd843eea741324eeac37/v4/player.js',
    revealContentAtSeconds: 335,
  },
  productPages: [
    {
      src: '/produto/pagina-01.webp',
      alt: 'Página real do produto explicando como realizar o desafio de 21 dias',
      caption: 'Apresentação e organização do desafio',
    },
    {
      src: '/produto/pagina-02.webp',
      alt: 'Página real do produto com orientações de segurança',
      caption: 'Orientações para uma prática segura',
    },
    {
      src: '/produto/pagina-03.webp',
      alt: 'Página real do produto sobre sensação, interpretação e reação',
      caption: 'Reconhecimento do ciclo',
    },
    {
      src: '/produto/pagina-04.webp',
      alt: 'Página real do produto sobre checagem corporal',
      caption: 'Identificação da checagem',
    },
    {
      src: '/produto/pagina-05.webp',
      alt: 'Página real do produto com exercício prático',
      caption: 'Exercícios com orientação passo a passo',
    },
    {
      src: '/produto/pagina-08.webp',
      alt: 'Página real do produto sobre retorno gradual às atividades',
      caption: 'Retorno gradual à rotina',
    },
  ],
  galleryPages: [
    {
      src: '/produto/pagina-09.webp',
      alt: 'Página real do produto com prática para palpitações',
      caption: 'Palpitações',
    },
    {
      src: '/produto/pagina-15.webp',
      alt: 'Página real do produto com prática para respiração e falta de ar',
      caption: 'Respiração e falta de ar',
    },
    {
      src: '/produto/pagina-21.webp',
      alt: 'Página real do produto com prática para tontura',
      caption: 'Tontura',
    },
    {
      src: '/produto/pagina-25.webp',
      alt: 'Página real do produto mostrando o mapa completo do ciclo',
      caption: 'Mapa completo do ciclo',
    },
    {
      src: '/produto/pagina-29.webp',
      alt: 'Página real do produto com plano de resposta neutra',
      caption: 'Plano de resposta neutra',
    },
    {
      src: '/produto/pagina-32.webp',
      alt: 'Página real do produto com balanço dos 21 dias',
      caption: 'Balanço dos 21 dias',
    },
  ],
  bonuses: [
    {
      title: '10 Cartões SOS para Momentos de Corpo em Alerta',
      description:
        'Dez cartões de consulta rápida para orientar o que fazer quando o corpo entrar em estado de alerta.',
      value: 'R$ 37',
      cover: '/bonus/bonus-sos.webp',
      visual: 'sos',
    },
    {
      title: 'Checklist de 8 Passos para Interromper a Checagem Corporal',
      description:
        'Um roteiro em oito passos para reconhecer e interromper o impulso de checar o corpo repetidamente.',
      value: 'R$ 27',
      cover: '/bonus/bonus-checklist.webp',
      visual: 'checklist',
    },
    {
      title: '7 Práticas Noturnas para Reduzir a Hipervigilância Antes de Dormir',
      description:
        'Sete práticas organizadas para reduzir o estado de vigilância corporal antes de dormir.',
      value: 'R$ 37',
      cover: '/bonus/bonus-noturno.webp',
      visual: 'night',
    },
    {
      title: '20 Frases de Reorientação para Momentos de Medo das Sensações Físicas',
      description:
        'Vinte frases curtas para reorientar a atenção quando o medo das sensações físicas aparecer.',
      value: 'R$ 27',
      cover: '/bonus/bonus-frases.webp',
      visual: 'phrases',
    },
    {
      title: 'Mapa Visual do Ciclo do Medo: Sintoma → Interpretação → Alerta → Checagem',
      description:
        'Um mapa visual para identificar cada etapa do ciclo entre sintoma, interpretação, alerta e checagem.',
      value: 'R$ 47',
      cover: '/bonus/bonus-mapa.webp',
      visual: 'map',
    },
  ],
}

const TRACKED_QUERY_KEYS = new Set([
  'fbclid',
  'gclid',
  'src',
  'sck',
])

export const buildCheckoutUrl = (
  currentSearch = typeof window === 'undefined' ? '' : window.location.search,
) => {
  const checkout = new URL(salesPageConfig.checkoutUrl)
  const current = new URLSearchParams(currentSearch)

  current.forEach((value, key) => {
    if (key.startsWith('utm_') || TRACKED_QUERY_KEYS.has(key)) {
      checkout.searchParams.set(key, value)
    }
  })

  return checkout.toString()
}
