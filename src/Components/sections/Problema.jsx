import './Problema.css'

const problems = [
  {
    id: '01',
    iconClass: 'icon-cyan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
      </svg>
    ),
    title: 'Estancamiento e Impostor Académico',
    body: 'Los alumnos carecen de inspiración, repitiendo ideas o evitando proponer por temor a la redundancia. El desconocimiento del "estado del arte" universitario limita la innovación.',
    color: 'cyan',
  },
  {
    id: '02',
    iconClass: 'icon-blue',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
      </svg>
    ),
    title: 'Fricción Administrativa',
    body: 'Los docentes y coordinadores pierden horas auditando proyectos de memoria, verificando plagios manualmente y buscando evidencias para certificaciones ISO/CACEI.',
    color: 'blue',
  },
  {
    id: '03',
    iconClass: 'icon-purple',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    title: 'Colisiones Silenciosas',
    body: 'Alumnos del mismo grado desarrollan soluciones casi idénticas simultáneamente sin que el sistema detecte la duplicidad en tiempo real, generando problemas éticos al final del ciclo.',
    color: 'purple',
  },
]

const dataPoints = [
  { label: 'Propuestas duplicadas', value: '~40%', color: 'accent-cyan' },
  { label: 'Horas de auditoría manual', value: '8h+', color: 'accent-blue' },
  { label: 'Repositorios estáticos', value: '0 búsqueda semántica', color: 'accent-purple' },
]

export default function Problema() {
  return (
    <section id="problema" className="problema-section">
      <div className="section-wrapper">
        <div className="problema-header">
          <p className="eyebrow">Planteamiento del problema</p>
          <h2 className="section-title">
            La pérdida de<br />
            <span className="accent-cyan">memoria institucional</span>
          </h2>
          <p className="section-lead">
            Los archivos académicos quedan atrapados en repositorios estáticos (Google Drive),
            generando tres cuellos de botella críticos que bloquean la innovación y saturan
            la carga docente.
          </p>
        </div>

        {/* Data banner */}
        <div className="problema-banner">
          {dataPoints.map((d, i) => (
            <div key={i} className="problema-banner__item">
              <span className={`problema-banner__value ${d.color}`}>{d.value}</span>
              <span className="problema-banner__label">{d.label}</span>
            </div>
          ))}
        </div>

        {/* Problem cards */}
        <div className="problema-grid">
          {problems.map((p) => (
            <div key={p.id} className={`card problema-card problema-card--${p.color}`}>
              <span className="problema-card__num">{p.id}</span>
              <div className={`icon-circle ${p.iconClass}`}>{p.icon}</div>
              <h3 className="problema-card__title">{p.title}</h3>
              <p className="problema-card__body">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Context callout */}
        <div className="problema-callout">
          <div className="problema-callout__icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <p className="problema-callout__text">
            El aislamiento de archivos en repositorios estáticos impide el acceso semántico al conocimiento histórico,
            lo que genera redundancia, plagio involuntario y pérdida del acervo institucional ciclo tras ciclo.
          </p>
        </div>
      </div>
      <div className="neon-divider" />
    </section>
  )
}
