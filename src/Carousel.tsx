import type { CSSProperties } from 'react'
import type { ProductPage } from './config'

type CarouselProps = {
  items: ProductPage[]
  intervalMs: number
  label: string
  variant?: 'single' | 'gallery'
}

export function Carousel({
  items,
  intervalMs,
  label,
  variant = 'single',
}: CarouselProps) {
  const loopItems = [...items, ...items]
  const durationSeconds = Math.max(28, (intervalMs * items.length) / 1000)

  return (
    <div
      className={`carousel carousel--${variant}`}
      aria-roledescription="carrossel"
      aria-label={label}
      style={{ '--carousel-duration': `${durationSeconds}s` } as CSSProperties}
    >
      <div className="carousel__stage">
        <div className="carousel__track">
          {loopItems.map((item, index) => {
            const isDuplicate = index >= items.length
            const itemIndex = index % items.length

            return (
              <figure
                className="carousel__figure"
                aria-hidden={isDuplicate ? 'true' : undefined}
                key={`${item.src}-${index}`}
              >
                <img
                  className="carousel__page"
                  src={item.src}
                  alt={isDuplicate ? '' : item.alt}
                  loading={variant === 'single' && itemIndex === 0 ? 'eager' : 'lazy'}
                  fetchPriority={variant === 'single' && itemIndex === 0 ? 'high' : 'auto'}
                  width="1100"
                  height="1556"
                  draggable="false"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            )
          })}
        </div>
      </div>

      <p className="carousel__hint">
        As páginas passam automaticamente
      </p>
    </div>
  )
}
