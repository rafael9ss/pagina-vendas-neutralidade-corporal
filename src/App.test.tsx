import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from './App'
import { buildCheckoutUrl, salesPageConfig } from './config'

afterEach(cleanup)

describe('Página de vendas', () => {
  it('mantém as nove seções na ordem definida', () => {
    render(<App />)
    const markers = Array.from(document.querySelectorAll('.section-marker')).map(
      (marker) => marker.textContent?.replace(/\s+/g, ' ').trim(),
    )

    expect(markers).toEqual([
      'SEÇÃO 1',
      'SEÇÃO 2',
      'SEÇÃO 3',
      'SEÇÃO 4',
      'SEÇÃO 5',
      'SEÇÃO 6',
      'SEÇÃO 7',
      'SEÇÃO 8',
      'SEÇÃO 9',
    ])
  })

  it('renderiza literalmente os textos comerciais principais', () => {
    render(<App />)

    expect(screen.getByRole('heading', {
      name: 'Seu corpo não está com defeito. Ele está preso num ciclo de alerta que você mesmo, sem querer, alimenta.',
    })).toBeTruthy()
    expect(screen.getByText(
      /Esse padrão tem nome\s+e tem saída\. Mas não pelo caminho que você está tentando\./,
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

  it('mantém os CTAs comerciais apontando para o checkout', () => {
    render(<App />)
    const checkoutLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        `a[href^="${salesPageConfig.checkoutUrl}"]`,
      ),
    )

    expect(checkoutLinks.length).toBeGreaterThanOrEqual(3)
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
