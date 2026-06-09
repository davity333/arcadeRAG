import './Objetivos.css'

const specific = [
  {
    num: '01',
    color: 'cyan',
    title: 'Pipeline ETL y Minería Cloud',
    body: 'Extracción asíncrona mediante API de Google Drive (OAuth 2.0) para centralizar y estructurar el conocimiento histórico institucional.',
    tech: ['Python', 'FastAPI', 'OAuth 2.0'],
  },
  {
    num: '02',
    color: 'blue',
    title: 'Innovación por Océanos Azules',
    body: 'Algoritmo de Densidad Espacial (Inverse Clustering) para identificar áreas de oportunidad técnica y sugerirlas a los estudiantes.',
    tech: ['Scikit-Learn', 'Clustering'],
  },
  {
    num: '03',
    color: 'purple',
    title: 'Validación y Auditoría Algorítmica',
    body: 'Motor de detección de colisiones que audita la originalidad contra el histórico y contra propuestas actuales del mismo ciclo.',
    tech: ['ChromaDB', 'NLP', 'NLTK'],
  },
  {
    num: '04',
    color: 'cyan',
    title: 'Matchmaking Inteligente',
    body: 'Motor de reclutamiento filtrado por grado y grupo para formar equipos equilibrados basados en habilidades técnicas complementarias.',
    tech: ['PostgreSQL', 'Filtrado'],
  },
  {
    num: '05',
    color: 'blue',
    title: 'Afinamiento de LLM (LoRA/QLoRA)',
    body: 'Entrenamiento de modelo local (Llama-3 8B) para actuar como tutor académico y generador de preguntas para el simulador de defensa.',
    tech: ['HuggingFace', 'PEFT', 'LoRA'],
  },
  {
    num: '06',
    color: 'purple',
    title: 'Simulador de Defensa por Voz',
    body: 'Integración del micrófono móvil para que el LLM evalúe la capacidad de defensa oral mediante preguntas críticas en tiempo real.',
    tech: ['Flutter', 'Speech API'],
  },
  {
    num: '07',
    color: 'cyan',
    title: 'Trazabilidad Docente',
    body: 'Sistema de historial de decisiones donde la IA documenta la justificación técnica de cada rechazo con respaldo legal y administrativo.',
    tech: ['PostgreSQL', 'Logs IA'],
  },
]

export default function Objetivos() {
  return (
    <section id="objetivos" className="objetivos-section">
      <div className="section-wrapper">
        <p className="eyebrow">Objetivos</p>
        <h2 className="section-title">
          General y específicos
        </h2>

        {/* General */}
        <div className="obj-general">
          <div className="obj-general__label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><path d="M12 8l4 4-4 4M8 12h8"/>
            </svg>
            Objetivo general
          </div>
          <p className="obj-general__text">
            Desarrollar una plataforma <strong>SaaS móvil de cliente ligero</strong> respaldada por una arquitectura RAG on-premise, que automatice la validación de originalidad de propuestas, gestione la formación estratégica de equipos mediante matchmaking y fomente la innovación mediante la revelación de <span className="accent-cyan">"Océanos Azules"</span>, centralizando el acervo histórico en un motor de búsqueda semántica de propiedad institucional.
          </p>
        </div>

        {/* Specific */}
        <div className="obj-grid">
          {specific.map((o) => (
            <div key={o.num} className={`card obj-card obj-card--${o.color}`}>
              <div className="obj-card__header">
                <span className={`obj-card__num accent-${o.color}`}>{o.num}</span>
                <div className="obj-card__tech">
                  {o.tech.map((t) => (
                    <span key={t} className={`badge badge-${o.color === 'cyan' ? 'cyan' : o.color === 'blue' ? 'blue' : 'purple'}`}
                      style={{ fontSize: '10px', padding: '2px 8px' }}>{t}</span>
                  ))}
                </div>
              </div>
              <h3 className="obj-card__title">{o.title}</h3>
              <p className="obj-card__body">{o.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="neon-divider" />
    </section>
  )
}
