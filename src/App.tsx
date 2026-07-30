import { Carousel } from './Carousel'
import { buildCheckoutUrl, salesPageConfig } from './config'
import { Icon } from './Icon'
import { VslPlayer } from './VslPlayer'

const checkoutLabel = 'Quero iniciar o Desafio 21 Dias'

function CheckoutButton({
  className = '',
  label = checkoutLabel,
}: {
  className?: string
  label?: string
}) {
  return (
    <a className={`cta ${className}`} href={buildCheckoutUrl()}>
      <span>{label}</span>
      <Icon name="arrow" />
    </a>
  )
}

function OfferAnchorButton({ label = checkoutLabel }: { label?: string }) {
  return (
    <a className="cta" href="#oferta">
      <span>{label}</span>
      <Icon name="arrow" />
    </a>
  )
}

function SectionMarker({ number }: { number: string }) {
  return (
    <div className="section-marker" aria-hidden="true">
      <span>SEÇÃO {number}</span>
    </div>
  )
}

function TrustStrip() {
  return (
    <div className="trust-strip" aria-label="Condições da oferta">
      <div>
        <Icon name="lock" />
        <span>Pagamento seguro</span>
      </div>
      <div>
        <Icon name="spark" />
        <span>Acesso imediato</span>
      </div>
      <div>
        <Icon name="shield" />
        <span>Garantia de 30 dias</span>
      </div>
    </div>
  )
}

function BonusCover({
  index,
  title,
  value,
  visual,
}: {
  index: number
  title: string
  value: string
  visual: (typeof salesPageConfig.bonuses)[number]['visual']
}) {
  const iconName = {
    sos: 'heart',
    checklist: 'check',
    night: 'moon',
    phrases: 'breath',
    map: 'progress',
  }[visual] as 'heart' | 'check' | 'moon' | 'breath' | 'progress'

  return (
    <article className={`bonus-cover bonus-cover--${visual}`}>
      <div className="bonus-cover__topline">
        <span>Bônus {index}</span>
        <span>{value}</span>
      </div>
      <div className="bonus-cover__icon">
        <Icon name={iconName} size={32} />
      </div>
      <h3>{title}</h3>
      <div className="bonus-cover__detail" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </article>
  )
}

function DeviceComposition() {
  return (
    <div className="device-composition" aria-label="Produto aberto no celular, computador e pronto para impressão">
      <div className="device-composition__print" aria-hidden="true">
        <img src="/produto/pagina-03.webp" alt="" loading="lazy" width="1100" height="1556" />
        <img src="/produto/pagina-15.webp" alt="" loading="lazy" width="1100" height="1556" />
      </div>
      <figure className="device device--desktop">
        <div className="device__bar">
          <i />
          <i />
          <i />
        </div>
        <img
          src="/app/leitor.webp"
          alt="Desafio 21 Dias aberto no computador"
          loading="lazy"
          width="1600"
          height="798"
        />
      </figure>
      <figure className="device device--phone">
        <div className="device__speaker" />
        <img
          src="/app/biblioteca.webp"
          alt="Biblioteca digital Neutralidade Corporal aberta no celular"
          loading="lazy"
          width="826"
          height="791"
        />
      </figure>
    </div>
  )
}

function App() {
  const { productPages, galleryPages, bonuses } = salesPageConfig

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Ir para o início">
          <span>Neutralidade</span>
          <strong>Corporal</strong>
        </a>
        <a className="header-cta" href="#oferta">
          Ver oferta
          <Icon name="arrow" size={18} />
        </a>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero__decor hero__decor--one" aria-hidden="true" />
          <div className="hero__decor hero__decor--two" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <SectionMarker number="1" />
              <h1>
                <span>Seu corpo não está com defeito. Ele está preso num ciclo de alerta</span>{' '}
                <em>que você mesmo, sem querer, alimenta.</em>
              </h1>
              <p className="section-subheadline hero__subheadline">
                {'Esse padrão tem nome  e tem saída. Mas não pelo caminho que você está tentando.'}
              </p>
              <div className="hero__micro-proof" aria-hidden="true">
                <Icon name="heart" />
                <span />
                <Icon name="breath" />
                <span />
                <Icon name="shield" />
              </div>
            </div>
            <div className="hero__vsl">
              <VslPlayer />
              <TrustStrip />
            </div>
          </div>
        </section>

        <section className="section section--product">
          <div className="container split split--product">
            <div className="section-copy">
              <SectionMarker number="2" />
              <h2 className="section-title">Desafio 21 Dias</h2>
              <p className="section-subheadline">
                30 Exercícios Práticos para Vencer os Sintomas Físicos da Ansiedade
              </p>
              <OfferAnchorButton label="Quero conhecer o Desafio 21 Dias" />
            </div>
            <Carousel
              items={productPages}
              intervalMs={salesPageConfig.carouselIntervalMs}
              label="Páginas reais do Desafio 21 Dias"
            />
          </div>
        </section>

        <section className="section section--deliverables">
          <div className="container">
            <div className="section-heading section-heading--centered">
              <SectionMarker number="3" />
              <h2 className="section-title">
                30 exercícios práticos organizados por palpitações, falta de ar, tontura, hipervigilância corporal e ciclo do medo.
              </h2>
              <p className="section-subheadline">
                Cada exercício terá passo a passo de aplicação, indicação de quando usar, progressão simples para reduzir a reatividade às sensações físicas e fichas individuais com objetivo, instruções e tempo estimado de prática.
              </p>
            </div>

            <div className="deliverable-ribbon" aria-hidden="true">
              <span><Icon name="heart" /> Palpitações</span>
              <span><Icon name="breath" /> Falta de ar</span>
              <span><Icon name="progress" /> Tontura</span>
              <span><Icon name="shield" /> Ciclo do medo</span>
            </div>

            <Carousel
              items={galleryPages}
              intervalMs={salesPageConfig.galleryIntervalMs}
              label="Galeria interna com exercícios de diferentes categorias"
              variant="gallery"
            />
            <div className="centered-action">
              <OfferAnchorButton label="Quero receber os 30 exercícios" />
            </div>
          </div>
        </section>

        <section className="section section--format">
          <div className="container split split--format">
            <DeviceComposition />
            <div className="section-copy">
              <SectionMarker number="4" />
              <h2 className="section-title">PDF digital visual + versão pronta para imprimir</h2>
              <p className="section-subheadline">
                organizado em formato de desafio de 21 dias, com acesso imediato pelo celular ou computador.
              </p>
              <div className="format-badges">
                <span><Icon name="spark" /> Acesso imediato</span>
                <span><Icon name="phone" /> Uso no celular</span>
                <span><Icon name="computer" /> Uso no computador</span>
                <span><Icon name="print" /> Versão para impressão</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--promise">
          <div className="container promise-grid">
            <div className="promise-visual">
              <div className="book-mockup book-mockup--main">
                <img
                  src="/produto/capa-desafio.webp"
                  alt="Capa real do Desafio 21 Dias"
                  width="800"
                  height="1200"
                  loading="lazy"
                />
              </div>
              <div className="progress-card">
                <div>
                  <Icon name="calendar" />
                  <span>21 dias</span>
                </div>
                <div className="progress-card__days" aria-hidden="true">
                  {Array.from({ length: 21 }, (_, index) => (
                    <i key={index} className={index < 14 ? 'is-filled' : ''} />
                  ))}
                </div>
              </div>
            </div>
            <div className="promise-copy">
              <SectionMarker number="5" />
              <h2 className="section-title">
                Pare de Entrar em Pânico com Cada Sensação do Corpo:
              </h2>
              <p className="section-subheadline">
                Use 30 Exercícios Práticos para Romper o Ciclo do Medo.
              </p>
              <CheckoutButton />
            </div>
          </div>
        </section>

        <section className="section section--mechanism">
          <div className="container">
            <div className="mechanism-heading">
              <SectionMarker number="6" />
              <h2 className="section-title">Recalibração do Alarme Corporal</h2>
              <p className="section-subheadline">
                os 30 exercícios atuam sobre o ciclo em que a pessoa sente uma sensação corporal, interpreta como sinal de perigo, entra em estado de alerta, monitora ainda mais o corpo e percebe os sintomas com maior intensidade.
              </p>
            </div>

            <div className="cycle-map" aria-label="Ciclo de intensificação dos sintomas">
              {[
                ['heart', 'Sensação corporal'],
                ['progress', 'Interpretação de perigo'],
                ['spark', 'Estado de alerta'],
                ['shield', 'Monitoramento do corpo'],
                ['breath', 'Sintomas mais intensos'],
              ].map(([icon, label], index) => (
                <div className="cycle-map__item" key={label}>
                  <div><Icon name={icon as 'heart'} /></div>
                  <span>{label}</span>
                  {index < 4 ? <Icon name="chevron" className="cycle-map__arrow" /> : null}
                </div>
              ))}
            </div>

            <div className="mechanism-explanation">
              <div className="mechanism-explanation__text">
                <p>
                  Ao longo dos 21 dias, os exercícios trabalham o reconhecimento das sensações sem interpretá-las automaticamente como ameaça, a redução de pensamentos catastróficos e o treino de respostas mais calmas e menos reativas. O objetivo é enfraquecer progressivamente a associação automática entre “sensação física” e “perigo”, ajudando a reduzir o ciclo de medo, hipervigilância e checagem corporal.
                </p>
              </div>
              <div className="recalibration-visual" aria-label="Representação visual da recalibração ao longo de 21 dias">
                <div className="recalibration-visual__head">
                  <span>Resposta mais reativa</span>
                  <span>Resposta mais calma</span>
                </div>
                <div className="recalibration-visual__route">
                  {Array.from({ length: 21 }, (_, index) => (
                    <i key={index} style={{ '--index': index } as React.CSSProperties} />
                  ))}
                </div>
                <div className="recalibration-visual__legend">
                  <span>1</span>
                  <strong>Recalibração do Alarme Corporal</strong>
                  <span>21</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--bonuses">
          <div className="container">
            <div className="section-heading section-heading--centered">
              <SectionMarker number="7" />
              <h2 className="section-title">Bônus</h2>
            </div>

            <div className="bonus-grid">
              {bonuses.map((bonus, index) => (
                <BonusCover
                  key={bonus.title}
                  index={index + 1}
                  title={bonus.title}
                  value={bonus.value}
                  visual={bonus.visual}
                />
              ))}
            </div>

            <div className="bonus-total">
              <span>Valor total dos bônus:</span>
              <strong>R$ 175 — GRÁTIS.</strong>
            </div>
          </div>
        </section>

        <section className="section section--offer" id="oferta">
          <div className="container">
            <div className="offer-card">
              <div className="offer-card__visual">
                <div className="offer-card__book">
                  <img
                    src="/produto/capa-desafio.webp"
                    alt="Desafio 21 Dias acompanhado dos cinco bônus"
                    width="800"
                    height="1200"
                    loading="lazy"
                  />
                </div>
                <div className="offer-card__bonus-stack" aria-hidden="true">
                  {bonuses.map((bonus, index) => (
                    <span key={bonus.title} style={{ '--bonus-index': index } as React.CSSProperties}>
                      Bônus {index + 1}
                    </span>
                  ))}
                </div>
              </div>

              <div className="offer-card__content">
                <SectionMarker number="8" />
                <div className="offer-price">
                  <h2>De <s>R$ 147</s></h2>
                  <strong>R$ 37,90</strong>
                  <p>pagamento único.</p>
                </div>

                <ul className="offer-checklist">
                  <li><Icon name="check" /> Desafio 21 Dias — 30 Exercícios Práticos para Vencer os Sintomas Físicos da Ansiedade</li>
                  {bonuses.map((bonus) => (
                    <li key={bonus.title}><Icon name="check" /> {bonus.title}</li>
                  ))}
                </ul>

                <CheckoutButton
                  className="cta--offer"
                  label="Quero começar agora por R$ 37,90"
                />

                <div className="offer-features">
                  <span><Icon name="payment" /> Pagamento único</span>
                  <span><Icon name="spark" /> Acesso imediato</span>
                  <span><Icon name="computer" /> Material digital</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--guarantee">
          <div className="container guarantee-card">
            <div className="guarantee-seal" aria-hidden="true">
              <span>30</span>
              <strong>DIAS</strong>
              <Icon name="shield" />
            </div>
            <div className="guarantee-copy">
              <SectionMarker number="9" />
              <h2 className="section-title">Garantia Incondicional de 30 Dias.</h2>
              <p className="section-subheadline">
                Se por qualquer motivo achar que o produto não é para você, devolvemos 100% do valor pago em até 30 dias. Sem perguntas, sem burocracia.
              </p>
              <CheckoutButton label="Quero iniciar com garantia de 30 dias" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Neutralidade Corporal</span>
        <strong>Desafio 21 Dias</strong>
      </footer>
    </>
  )
}

export { App }
