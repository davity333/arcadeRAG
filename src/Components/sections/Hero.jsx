import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      {/* Ambient blobs */}
      <div className="hero-blob hero-blob--cyan" aria-hidden="true" />
      <div className="hero-blob hero-blob--purple" aria-hidden="true" />

      {/* Scan line effect */}
      <div className="scan-line" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-badge">
          <span className="badge badge-cyan">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">
              <circle cx="4" cy="4" r="4"/>
            </svg>
            Proyecto de Innovación Académica
          </span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title--sub">Presentando</span>
          Acade<span className="hero-title--accent">RAG</span>
        </h1>

        <p className="hero-subtitle">
          Ecosistema Móvil Inteligente para la Auditoría Académica y la Exploración del Capital Intelectual
          mediante Minería de Datos, NLP y Afinamiento de Modelos de Lenguaje.
        </p>

        <div className="hero-tags">
          <span className="badge badge-blue">RAG · Retrieval-Augmented Generation</span>
          <span className="badge badge-purple">LLM Fine-Tuning · LoRA/QLoRA</span>
          <span className="badge badge-cyan">NLP · Minería de Datos</span>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat__value accent-cyan">3</span>
            <span className="hero-stat__label">Cuellos de botella resueltos</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat__value accent-blue">2</span>
            <span className="hero-stat__label">Tipos de usuario</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat__value accent-purple">On-premise</span>
            <span className="hero-stat__label">Privacidad institucional</span>
          </div>
        </div>
      </div>

      {/* Decorative circuit lines */}
      <svg className="hero-circuit" viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <path d="M0 150 H80 L120 100 H200 L240 150 H320 L360 120 H400" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.25"/>
        <path d="M0 200 H60 L100 160 H180 L220 200 H300 L340 180 H400" stroke="#2563eb" strokeWidth="1" strokeOpacity="0.2"/>
        <circle cx="120" cy="100" r="3" fill="#00d4ff" fillOpacity="0.5"/>
        <circle cx="240" cy="150" r="3" fill="#00d4ff" fillOpacity="0.5"/>
        <circle cx="100" cy="160" r="3" fill="#2563eb" fillOpacity="0.5"/>
        <circle cx="220" cy="200" r="3" fill="#2563eb" fillOpacity="0.5"/>
      </svg>

      <div className="neon-divider" />
    </section>
  )
}
