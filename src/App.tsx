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

function OfferAnchorButton({
  className = '',
  label = checkoutLabel,
}: {
  className?: string
  label?: string
}) {
  return (
    <a className={`cta ${className}`} href="#oferta">
      <span>{label}</span>
      <Icon name="arrow" />
    </a>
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
  description,
  value,
  cover,
}: {
  index: number
  title: string
  description: string
  value: string
  cover: string
}) {
  return (
    <article className="bonus-cover">
      <div className="bonus-cover__book">
        <img src={cover} alt="" loading="lazy" width="800" height="1200" />
        <div className="bonus-cover__copy">
          <span>Bônus {index}</span>
          <h3>{title}</h3>
        </div>
      </div>
      <div className="bonus-cover__meta">
        <strong>Bônus {index}</strong>
        <span>Valor: {value}.</span>
      </div>
      <p className="bonus-cover__description">{description}</p>
    </article>
  )
}

function DeviceComposition() {
  return (
    <div
      className="access-showcase"
      aria-label="Desafio 21 Dias aberto no tablet e no celular, acompanhado da versão para impressão"
    >
      <figure className="access-showcase__tablet">
        <div className="access-showcase__screen access-showcase__screen--tablet">
          <span className="access-showcase__camera" aria-hidden="true" />
          <img
            src="/app/leitor.webp"
            alt="Leitor do Desafio 21 Dias aberto em um tablet"
            loading="lazy"
            width="1600"
            height="798"
          />
        </div>
        <figcaption>
          <Icon name="computer" size={18} />
          <span><strong>No tablet</strong> para acompanhar cada exercício</span>
        </figcaption>
      </figure>

      <div className="access-showcase__lower">
        <figure className="access-showcase__phone">
          <div className="access-showcase__screen access-showcase__screen--phone">
            <span className="access-showcase__speaker" aria-hidden="true" />
            <img
              src="/app/biblioteca.webp"
              alt="Biblioteca digital Neutralidade Corporal aberta em um celular"
              loading="lazy"
              width="826"
              height="791"
            />
          </div>
          <figcaption>
            <Icon name="phone" size={18} />
            <span><strong>No celular</strong> para acessar onde estiver</span>
          </figcaption>
        </figure>

        <figure className="access-showcase__print">
          <div className="access-showcase__pages">
            <img
              src="/produto/pagina-03.webp"
              alt="Página do ciclo corporal pronta para imprimir"
              loading="lazy"
              width="1100"
              height="1556"
            />
            <img
              src="/produto/pagina-15.webp"
              alt="Página de exercício de respiração pronta para imprimir"
              loading="lazy"
              width="1100"
              height="1556"
            />
          </div>
          <figcaption>
            <Icon name="print" size={18} />
            <span><strong>Para imprimir</strong> e praticar no papel</span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}

function OfferBundle() {
  return (
    <figure
      className="offer-bundle"
      aria-label="Desafio 21 Dias acompanhado dos cinco bônus"
    >
      <img
        src="/oferta/mockup-oferta.webp"
        alt="Desafio 21 Dias apresentado como workbook e versão digital, acompanhado dos cinco bônus"
        width="1250"
        height="1250"
        loading="lazy"
      />
    </figure>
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
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero__decor hero__decor--one" aria-hidden="true" />
          <div className="hero__decor hero__decor--two" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              <h1>Um desafio prático de 21 dias, baseado em técnicas terapêuticas e medicinais, para reduzir a ansiedade, acalmar o corpo e recuperar sua rotina.</h1>
              <p className="section-subheadline hero__subheadline">
                <span>Ansiedade não se vence com mais remédios tarja preta. Ela se vence com técnicas certas, aplicadas com constância e direção.</span>
                <strong>👇 Veja o vídeo abaixo 👇</strong>
              </p>
              <p className="hero__medical-note">
                Não interrompa ou altere medicamentos sem orientação profissional.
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
              <div className="vsl-delayed vsl-delayed--hero">
                <OfferAnchorButton
                  className="cta--hero cta--pulse"
                  label="Quero iniciar o Desafio 21 Dias"
                />
                <TrustStrip />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--product vsl-delayed">
          <div className="container split split--product">
            <div className="section-copy">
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

        <section className="section section--deliverables vsl-delayed" id="entregaveis">
          <div className="container">
            <div className="section-heading section-heading--centered">
              <h2 className="section-title">
                30 exercícios práticos organizados por palpitações, falta de ar, tontura, hipervigilância corporal e ciclo do medo.
              </h2>
              <p className="deliverables-intro">Cada exercício terá:</p>
              <div className="deliverables-cards">
                <article>
                  <Icon name="check" />
                  <span>passo a passo de aplicação</span>
                </article>
                <article>
                  <Icon name="calendar" />
                  <span>indicação de quando usar</span>
                </article>
                <article>
                  <Icon name="progress" />
                  <span>progressão simples para reduzir a reatividade às sensações físicas</span>
                </article>
                <article>
                  <Icon name="spark" />
                  <span>fichas individuais com objetivo, instruções e tempo estimado de prática.</span>
                </article>
              </div>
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

        <section className="section section--format vsl-delayed" id="formatos">
          <div className="container split split--format">
            <DeviceComposition />
            <div className="section-copy">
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

        <section className="section section--promise vsl-delayed">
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
              <h2 className="section-title">
                Pare de Entrar em Pânico com Cada Sensação do Corpo:
              </h2>
              <p className="section-subheadline">
                Use 30 Exercícios Práticos para Romper o Ciclo do Medo.
              </p>
              <OfferAnchorButton />
            </div>
          </div>
        </section>

        <section className="section section--mechanism vsl-delayed">
          <div className="container">
            <div className="mechanism-heading">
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

        <section className="section section--bonuses vsl-delayed" id="bonus">
          <div className="container">
            <div className="section-heading section-heading--centered">
              <h2 className="section-title">Bônus</h2>
            </div>

            <div className="bonus-grid">
              {bonuses.map((bonus, index) => (
                <BonusCover
                  key={bonus.title}
                  index={index + 1}
                  title={bonus.title}
                  description={bonus.description}
                  value={bonus.value}
                  cover={bonus.cover}
                />
              ))}
            </div>

            <div className="bonus-total">
              <span>Valor total dos bônus:</span>
              <strong>R$ 175 — GRÁTIS.</strong>
            </div>
          </div>
        </section>

        <section className="section section--offer vsl-delayed" id="oferta">
          <div className="container">
            <div className="offer-card">
              <div className="offer-card__visual">
                <OfferBundle />
              </div>

              <div className="offer-card__content">
                <div className="offer-price">
                  <h2>De <s>R$ 147</s></h2>
                  <div className="offer-price__installments">
                    <span>10x de</span>
                    <strong>R$ 3,79</strong>
                  </div>
                  <p className="offer-price__cash">ou R$ 37,90 à vista</p>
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

        <section className="section section--guarantee vsl-delayed">
          <div className="container guarantee-card">
            <div className="guarantee-seal" aria-hidden="true">
              <span>30</span>
              <strong>DIAS</strong>
              <Icon name="shield" />
            </div>
            <div className="guarantee-copy">
              <h2 className="section-title">Garantia Incondicional de 30 Dias.</h2>
              <p className="section-subheadline">
                Se por qualquer motivo achar que o produto não é para você, devolvemos 100% do valor pago em até 30 dias. Sem perguntas, sem burocracia.
              </p>
              <OfferAnchorButton label="Quero iniciar com garantia de 30 dias" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer vsl-delayed">
        <span>Neutralidade Corporal</span>
        <strong>Desafio 21 Dias</strong>
      </footer>
    </>
  )
}

export { App }
