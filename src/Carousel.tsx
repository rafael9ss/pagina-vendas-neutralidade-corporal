import { useCallback, useEffect, useRef, useState } from 'react'
import type { ProductPage } from './config'
import { Icon } from './Icon'

type CarouselProps = {
  items: ProductPage[]
  intervalMs: number
  label: string
  variant?: 'single' | 'gallery'
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Carousel({
  items,
  intervalMs,
  label,
  variant = 'single',
}: CarouselProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(prefersReducedMotion)
  const pointerStart = useRef<number | null>(null)

  const goTo = useCallback(
    (index: number, userInitiated = true) => {
      setActive((index + items.length) % items.length)
      if (userInitiated) setPaused(true)
    },
    [items.length],
  )

  useEffect(() => {
    if (paused || items.length < 2) return
    const timer = window.setInterval(
      () => setActive((value) => (value + 1) % items.length),
      intervalMs,
    )
    return () => window.clearInterval(timer)
  }, [intervalMs, items.length, paused])

  const handlePointerDown = (event: React.PointerEvent) => {
    pointerStart.current = event.clientX
  }

  const handlePointerUp = (event: React.PointerEvent) => {
    if (pointerStart.current === null) return
    const delta = event.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(delta) < 36) return
    goTo(active + (delta < 0 ? 1 : -1))
  }

  return (
    <div
      className={`carousel carousel--${variant}`}
      aria-roledescription="carrossel"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="carousel__stage">
        {variant === 'gallery' ? (
          <div className="carousel__gallery-stack" aria-live="polite">
            <img
              className="carousel__page carousel__page--side"
              src={items[(active + items.length - 1) % items.length].src}
              alt=""
              loading="lazy"
              width="1100"
              height="1556"
            />
            <figure className="carousel__figure carousel__figure--gallery">
              <img
                className="carousel__page"
                src={items[active].src}
                alt={items[active].alt}
                loading={active === 0 ? 'eager' : 'lazy'}
                width="1100"
                height="1556"
                draggable="false"
              />
              <figcaption>{items[active].caption}</figcaption>
            </figure>
            <img
              className="carousel__page carousel__page--side"
              src={items[(active + 1) % items.length].src}
              alt=""
              loading="lazy"
              width="1100"
              height="1556"
            />
          </div>
        ) : (
          <figure className="carousel__figure" aria-live="polite">
            <img
              className="carousel__page"
              src={items[active].src}
              alt={items[active].alt}
              loading={active === 0 ? 'eager' : 'lazy'}
              width="1100"
              height="1556"
              draggable="false"
            />
            <figcaption>{items[active].caption}</figcaption>
          </figure>
        )}
      </div>

      <div className="carousel__controls">
        <button
          className="carousel__arrow carousel__arrow--previous"
          type="button"
          aria-label="Ver página anterior"
          onClick={() => goTo(active - 1)}
        >
          <Icon name="chevron" />
        </button>
        <div className="carousel__dots" aria-label="Escolher página">
          {items.map((item, index) => (
            <button
              className={`carousel__dot${index === active ? ' is-active' : ''}`}
              type="button"
              aria-label={`Ver ${item.caption}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => goTo(index)}
              key={item.src}
            />
          ))}
        </div>
        <button
          className="carousel__arrow"
          type="button"
          aria-label="Ver próxima página"
          onClick={() => goTo(active + 1)}
        >
          <Icon name="chevron" />
        </button>
      </div>

      <p className="carousel__hint">
        {paused ? 'Navegue pelas páginas' : 'As páginas avançam automaticamente'}
      </p>
    </div>
  )
}
