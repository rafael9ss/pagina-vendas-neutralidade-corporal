import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { buildCheckoutUrl, salesPageConfig } from './config'

afterEach(cleanup)

describe('Página de vendas', () => {
  it('mantém as nove seções sem exibir marcadores editoriais', () => {
    render(<App />)
    const sections = document.querySelectorAll('main > section')

    expect(sections).toHaveLength(9)
    expect(document.querySelector('.section-marker')).toBeNull()
    expect(document.body.textContent).not.toMatch(/SEÇÃO\s+\d/)
  })

  it('renderiza literalmente os textos comerciais principais', () => {
    render(<App />)

    expect(screen.getByRole('heading', {
      name: 'Um desafio prático de 21 dias, baseado em técnicas terapêuticas e medicinais, para reduzir a ansiedade, acalmar o corpo e recuperar sua rotina.',
    })).toBeTruthy()
    expect(screen.getByText(
      'Ansiedade não se vence com mais remédios tarja preta. Ela se vence com técnicas certas, aplicadas com constância e direção.',
    )).toBeTruthy()
    expect(screen.getByText('👇 Veja o vídeo abaixo 👇')).toBeTruthy()
    expect(screen.getByText(
      'Não interrompa ou altere medicamentos sem orientação profissional.',
    )).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Desafio 21 Dias' })).toBeTruthy()
    expect(screen.getByText(
      '30 Exercícios Práticos para Vencer os Sintomas Físicos da Ansiedade',
    )).toBeTruthy()
    expect(
      screen.getByText('Garantia Incondicional de 30 Dias.'),
    ).toBeTruthy()
    expect(
      screen.getByText(
        'Se por qualquer motivo achar que o produto não é para você, devolvemos 100% do valor pago em até 30 dias. Sem perguntas, sem burocracia.',
      ),
    ).toBeTruthy()
  })

  it('leva os CTAs das seções 2 e 3 para a oferta', () => {
    render(<App />)

    expect(
      screen.getByRole('link', { name: 'Quero conhecer o Desafio 21 Dias' }),
    ).toHaveProperty('href', expect.stringMatching(/#oferta$/))
    expect(
      screen.getByRole('link', { name: 'Quero receber os 30 exercícios' }),
    ).toHaveProperty('href', expect.stringMatching(/#oferta$/))
  })

  it('mantém somente o CTA da oferta apontando para o checkout', () => {
    render(<App />)
    const checkoutLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        `a[href^="${salesPageConfig.checkoutUrl}"]`,
      ),
    )
    const offerLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('a.cta[href="#oferta"]'),
    )
    const allCtas = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('a.cta'),
    )

    expect(checkoutLinks).toHaveLength(1)
    expect(checkoutLinks[0].classList.contains('cta--offer')).toBe(true)
    expect(offerLinks).toHaveLength(allCtas.length - 1)
  })

  it('destaca o parcelamento antes do preço à vista na oferta', () => {
    render(<App />)
    const offerPrice = document.querySelector('.offer-price')

    expect(offerPrice?.textContent).toContain('10x deR$ 3,79')
    expect(offerPrice?.textContent).toContain('ou R$ 37,90 à vista')
    expect(
      offerPrice?.querySelector('.offer-price__installments'),
    ).toBeTruthy()
  })

  it('posiciona o primeiro CTA para a oferta imediatamente abaixo da VSL', () => {
    render(<App />)
    const heroVsl = document.querySelector('.hero__vsl')
    const children = Array.from(heroVsl?.children ?? [])

    expect(children[0].classList.contains('vsl-shell')).toBe(true)
    expect(children[1].classList.contains('vsl-delayed--hero')).toBe(true)
    const heroCta = children[1].querySelector<HTMLAnchorElement>('.cta--hero')
    expect(heroCta?.href).toMatch(/#oferta$/)
  })

  it('sincroniza a liberação de toda a página com 5:35 da VSL', () => {
    const { container } = render(<App />)
    const player = container.querySelector('vturb-smartplayer') as
      | (HTMLElement & {
          displayHiddenElements: ReturnType<typeof vi.fn>
        })
      | null
    const displayHiddenElements = vi.fn()

    expect(salesPageConfig.vsl.revealContentAtSeconds).toBe(335)
    expect(document.querySelector('.vsl-delayed--hero')).toBeTruthy()
    expect(document.querySelector('.section--product.vsl-delayed')).toBeTruthy()
    expect(document.querySelector('#oferta.vsl-delayed')).toBeTruthy()
    expect(document.querySelector('footer.vsl-delayed')).toBeTruthy()

    if (!player) throw new Error('Player VTurb não encontrado')
    player.displayHiddenElements = displayHiddenElements
    player.dispatchEvent(new Event('player:ready'))

    expect(displayHiddenElements).toHaveBeenCalledWith(
      335,
      ['.vsl-delayed'],
      { persist: true },
    )
  })

  it('propaga UTMs e fbclid sem copiar parâmetros alheios', () => {
    const checkout = new URL(
      buildCheckoutUrl(
        '?utm_source=meta&utm_campaign=corpo&fbclid=abc123&debug=true',
      ),
    )

    expect(checkout.searchParams.get('utm_source')).toBe('meta')
    expect(checkout.searchParams.get('utm_campaign')).toBe('corpo')
    expect(checkout.searchParams.get('fbclid')).toBe('abc123')
    expect(checkout.searchParams.has('debug')).toBe(false)
  })

  it('usa páginas reais e mockups nomeados dos cinco bônus', () => {
    render(<App />)

    expect(
      screen.getByRole('img', {
        name: 'Página real do produto explicando como realizar o desafio de 21 dias',
      }),
    ).toHaveProperty(
      'src',
      expect.stringMatching(/\/produto\/pagina-01\.webp$/),
    )

    salesPageConfig.bonuses.forEach((bonus) => {
      expect(screen.getAllByText(bonus.title).length).toBeGreaterThan(0)
    })
  })

  it('mantém uma faixa contínua automática com cópias para o loop', () => {
    render(<App />)

    const carousel = document.querySelector('.carousel--single') as HTMLElement
    const track = carousel?.querySelector('.carousel__track') as HTMLElement
    const cards = carousel?.querySelectorAll('.carousel__figure')

    expect(track).toBeTruthy()
    expect(carousel.style.getPropertyValue('--carousel-duration')).toBe('28.8s')
    expect(cards).toHaveLength(salesPageConfig.productPages.length * 2)
  })
})
