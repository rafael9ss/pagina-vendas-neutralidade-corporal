import { useEffect, useRef } from 'react'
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
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (
      !track ||
      typeof track.animate !== 'function' ||
      prefersReducedMotion
    ) {
      return
    }

    let motion: Animation | undefined
    let resizeFrame = 0

    const startMotion = () => {
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0
      const loopDistance = (track.scrollWidth + gap) / 2
      if (loopDistance <= 0) return

      motion?.cancel()
      track.dataset.motionEngine = 'waapi'
      motion = track.animate(
        [
          { transform: 'translate3d(0, 0, 0)' },
          { transform: `translate3d(-${loopDistance}px, 0, 0)` },
        ],
        {
          duration: durationSeconds * 1000,
          iterations: Number.POSITIVE_INFINITY,
          easing: 'linear',
        },
      )
      motion.play()
    }

    const scheduleRestart = () => {
      window.cancelAnimationFrame(resizeFrame)
      resizeFrame = window.requestAnimationFrame(startMotion)
    }

    const ensurePlaying = () => {
      if (!document.hidden && motion?.playState !== 'running') {
        motion?.play()
      }
    }

    scheduleRestart()
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(scheduleRestart)

    resizeObserver?.observe(track)
    document.addEventListener('visibilitychange', ensurePlaying)
    window.addEventListener('pageshow', ensurePlaying)

    return () => {
      window.cancelAnimationFrame(resizeFrame)
      resizeObserver?.disconnect()
      document.removeEventListener('visibilitychange', ensurePlaying)
      window.removeEventListener('pageshow', ensurePlaying)
      motion?.cancel()
      delete track.dataset.motionEngine
    }
  }, [durationSeconds, items.length])

  return (
    <div
      className={`carousel carousel--${variant}`}
      aria-roledescription="carrossel"
      aria-label={label}
      style={{ '--carousel-duration': `${durationSeconds}s` } as CSSProperties}
    >
      <div className="carousel__stage">
        <div className="carousel__track" ref={trackRef}>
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
