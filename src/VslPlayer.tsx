import { useEffect } from 'react'
import { salesPageConfig } from './config'

type VturbPlayerElement = HTMLElement & {
  displayHiddenElements?: (
    delaySeconds: number,
    selectors: string[],
    options: { persist: boolean },
  ) => void
}

type PlayerReadyDetail = {
  config?: { id?: string }
  player?: VturbPlayerElement
}

export function VslPlayer() {
  const { videoId, scriptUrl, revealContentAtSeconds } = salesPageConfig.vsl

  useEffect(() => {
    const player = document.getElementById(
      `vid-${videoId}`,
    ) as VturbPlayerElement | null
    if (!player) return

    const scriptId = `vturb-script-${videoId}`
    let delayInitialized = false

    const handlePlayerReady = (event: Event) => {
      const detail = (event as CustomEvent<PlayerReadyDetail>).detail

      if (detail?.config?.id && detail.config.id !== videoId) return

      const readyPlayer = detail?.player ?? player
      if (
        delayInitialized ||
        typeof readyPlayer.displayHiddenElements !== 'function'
      ) {
        return
      }

      delayInitialized = true
      readyPlayer.displayHiddenElements(
        revealContentAtSeconds,
        ['.vsl-delayed'],
        { persist: true },
      )
    }

    player.addEventListener('player:ready', handlePlayerReady)
    document.addEventListener('player:ready', handlePlayerReady)

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = scriptUrl
      script.async = true
      document.head.appendChild(script)
    }

    return () => {
      player.removeEventListener('player:ready', handlePlayerReady)
      document.removeEventListener('player:ready', handlePlayerReady)
    }
  }, [revealContentAtSeconds, scriptUrl, videoId])

  return (
    <div className="vsl-shell" aria-label="Apresentação em vídeo">
      {/*
       * React aceita custom elements em runtime. O cast evita declarar tipos globais
       * para um componente controlado pelo player externo.
       */}
      {(
        <vturb-smartplayer
          id={`vid-${videoId}`}
          style={{
            display: 'block',
            margin: '0 auto',
            width: '100%',
            maxWidth: '400px',
          }}
        >
          <div className="vsl-placeholder">
            <span className="vsl-placeholder__play" aria-hidden="true" />
            <span>Carregando vídeo…</span>
          </div>
        </vturb-smartplayer>
      ) as React.ReactNode}
    </div>
  )
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'vturb-smartplayer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}
