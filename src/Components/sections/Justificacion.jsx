import './Justificacion.css'

const pillars = [
  {
    iconClass: 'icon-cyan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'Privacidad on-premise',
    body: 'Arquitectura RAG independiente de APIs externas. El acervo institucional nunca sale del servidor propio, garantizando propiedad intelectual y cumplimiento de normativas.',
  },
  {
    iconClass: 'icon-blue',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    title: 'Mobile-first proactivo',
    body: 'El docente audita plagios y gestiona reglas de exclusión desde el móvil en cualquier momento. La IA actúa proactivamente mediante notificaciones sin esperar interacción.',
  },
  {
    iconClass: 'icon-purple',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    title: 'Océanos Azules en lugar de rankings',
    body: 'Al reemplazar la lógica de "mejores proyectos" por análisis de densidad espacial, se ataca la raíz del estancamiento académico y se fuerza la innovación genuina.',
  },
  {
    iconClass: 'icon-amber',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Auditoría con respaldo legal',
    body: 'El historial de decisiones con trazabilidad IA documenta la justificación técnica de cada rechazo, brindando respaldo administrativo ante acreditaciones ISO/CACEI.',
  },
]

export default function Justificacion() {
  return (
    <section id="justificacion" className="justificacion-section">
      <div className="section-wrapper">
        <div className="just-layout">
          {/* Left column: text */}
          <div className="just-text">
            <p className="eyebrow">Justificación</p>
            <h2 className="section-title">
              Por qué este proyecto<br />
              <span className="accent-blue">es necesario ahora</span>
            </h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              No se trata de IA genérica. El núcleo de ingeniería radica en crear un sistema de
              Auditoría de Propiedad Intelectual institucional, descentralizado y mobile-first,
              que elimina tres cuellos de botella que ninguna herramienta actual resuelve de forma integrada.
            </p>

            {/* Architecture callout */}
            <div className="just-arch">
              <div className="just-arch__row">
                <span className="badge badge-cyan">Google Drive API v3</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                <span className="badge badge-blue">Pipeline ETL</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                <span className="badge badge-purple">ChromaDB + LLM</span>
              </div>
              <p className="just-arch__note">Flujo de datos totalmente on-premise</p>
            </div>
          </div>

          {/* Right column: pillar grid */}
          <div className="just-pillars">
            {pillars.map((p, i) => (
              <div key={i} className="card just-pillar">
                <div className={`icon-circle ${p.iconClass}`}>{p.icon}</div>
                <div>
                  <h3 className="just-pillar__title">{p.title}</h3>
                  <p className="just-pillar__body">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="neon-divider" />
    </section>
  )
}
