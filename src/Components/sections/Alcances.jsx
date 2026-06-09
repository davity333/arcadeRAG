import './Alcances.css'

const alcances = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.35 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    iconClass: 'icon-cyan',
    title: 'Plataforma SaaS móvil funcional',
    body: 'Aplicación móvil (Flutter/Kotlin) con cliente ligero conectado a backend FastAPI on-premise.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    iconClass: 'icon-blue',
    title: 'Motor semántico institucional',
    body: 'Indexación vectorial con ChromaDB del acervo histórico completo de proyectos de la institución.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
      </svg>
    ),
    iconClass: 'icon-purple',
    title: 'Simulador de defensa por voz',
    body: 'Integración de reconocimiento de voz móvil con el LLM fine-tuneado para sesiones de práctica.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    iconClass: 'icon-amber',
    title: 'Matchmaking entre estudiantes',
    body: 'Sistema de formación de equipos filtrado por grado, grupo y habilidades técnicas complementarias.',
  },
]

const limitaciones = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    text: 'El fine-tuning de Llama-3 8B requiere infraestructura GPU on-premise (mínimo 24 GB VRAM). No es viable en servidores compartidos básicos.',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    text: 'La calidad del análisis de océanos azules depende directamente del volumen y calidad del histórico de proyectos disponible.',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    text: 'El simulador de voz está limitado a idioma español; soporte multilenguaje requeriría modelos adicionales.',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    text: 'Integración inicial solo con Google Drive (OAuth 2.0); OneDrive y SharePoint se consideran fases posteriores.',
  },
]

export default function Alcances() {
  return (
    <section id="alcances" className="alcances-section">
      <div className="section-wrapper">
        <p className="eyebrow">Alcances y limitaciones</p>
        <h2 className="section-title">
          Qué incluye y <span className="accent-purple">qué delimita</span>
        </h2>
        <p className="section-lead">
          El proyecto abarca desde la ingesta de datos hasta el simulador oral. Las limitaciones
          son principalmente de infraestructura y datos, no de diseño.
        </p>

        <div className="alc-layout">
          {/* Alcances grid */}
          <div>
            <h3 className="alc-group-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Alcances del proyecto
            </h3>
            <div className="alc-grid">
              {alcances.map((a, i) => (
                <div key={i} className="card alc-card">
                  <div className={`icon-circle ${a.iconClass}`}>{a.icon}</div>
                  <h4 className="alc-card__title">{a.title}</h4>
                  <p className="alc-card__body">{a.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Limitaciones */}
          <div>
            <h3 className="alc-group-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
              Limitaciones actuales
            </h3>
            <div className="alc-limits">
              {limitaciones.map((l, i) => (
                <div key={i} className="alc-limit-item">
                  <span className="alc-limit-icon">{l.icon}</span>
                  <p className="alc-limit-text">{l.text}</p>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div className="alc-tech">
              <p className="alc-tech__label">Stack tecnológico</p>
              <div className="alc-tech__tags">
                {['Python', 'FastAPI', 'ChromaDB', 'PostgreSQL', 'PyTorch', 'HuggingFace', 'LoRA/QLoRA', 'Flutter', 'NLTK', 'Spacy', 'OAuth 2.0', 'Llama-3 8B'].map(t => (
                  <span key={t} className="badge badge-blue" style={{ fontSize: '11px' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="neon-divider" />
    </section>
  )
}
