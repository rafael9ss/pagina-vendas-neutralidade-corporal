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

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-marker" aria-hidden="true">
      <span>{number}</span>
      <span>{label}</span>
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
          src="/app/biblioteca.webp"
          alt="Biblioteca digital Neutralidade Corporal aberta no computador"
          loading="lazy"
          width="826"
          height="791"
        />
      </figure>
      <figure className="device device--phone">
        <div className="device__speaker" />
        <img
          src="/app/leitor.webp"
          alt="Leitor digital do Desafio 21 Dias aberto no celular"
          loading="lazy"
          width="1600"
          height="798"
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
              <SectionMarker number="01" label="Dor principal" />
              <h1>
                Sentir sintomas físicos da ansiedade, interpretá-los como sinais de algo grave e entrar em um ciclo de medo, hipervigilância e checagem constante do corpo, mesmo após exames médicos normais.
              </h1>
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
              <SectionMarker number="02" label="Produto principal" />
              <h2>
                Desafio 21 Dias — 30 Exercícios Práticos para Vencer os Sintomas Físicos da Ansiedade
              </h2>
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
              <SectionMarker number="03" label="Entregáveis" />
              <h2>
                30 exercícios práticos organizados por palpitações, falta de ar, tontura, hipervigilância corporal e ciclo do medo. Cada exercício terá passo a passo de aplicação, indicação de quando usar, progressão simples para reduzir a reatividade às sensações físicas e fichas individuais com objetivo, instruções e tempo estimado de prática.
              </h2>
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
              <SectionMarker number="04" label="Formato" />
              <h2>
                APP digital visual + versão pronta para imprimir, organizado em formato de desafio de 21 dias, com acesso imediato pelo celular ou computador.
              </h2>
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
              <SectionMarker number="05" label="Promessa" />
              <h2>
                Pare de Entrar em Pânico com Cada Sensação do Corpo: Use 30 Exercícios Práticos para Romper o Ciclo do Medo.
              </h2>
              <CheckoutButton />
            </div>
          </div>
        </section>

        <section className="section section--mechanism">
          <div className="container">
            <div className="mechanism-heading">
              <SectionMarker number="06" label="Mecanismo" />
              <h2>
                Recalibração do Alarme Corporal: os 30 exercícios atuam sobre o ciclo em que a pessoa sente uma sensação corporal, interpreta como sinal de perigo, entra em estado de alerta, monitora ainda mais o corpo e percebe os sintomas com maior intensidade.
              </h2>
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
              <SectionMarker number="07" label="Bônus" />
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
                <SectionMarker number="08" label="Valor" />
                <div className="offer-price">
                  <span>De <s>R$ 147</s> por</span>
                  <strong>R$ 37,90</strong>
                  <em>pagamento único.</em>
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
              <SectionMarker number="09" label="Garantia" />
              <h2>Garantia Incondicional de 30 Dias.</h2>
              <p>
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
