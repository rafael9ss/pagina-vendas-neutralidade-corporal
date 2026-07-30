import { useEffect } from 'react'
import { salesPageConfig } from './config'

export function VslPlayer() {
  const { videoId, scriptUrl } = salesPageConfig.vsl

  useEffect(() => {
    const scriptId = `vturb-script-${videoId}`
    if (document.getElementById(scriptId)) return

    const script = document.createElement('script')
    script.id = scriptId
    script.src = scriptUrl
    script.async = true
    document.head.appendChild(script)
  }, [scriptUrl, videoId])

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
