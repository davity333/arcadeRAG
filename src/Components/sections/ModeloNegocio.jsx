import { useState } from 'react'
import './ModeloNegocio.css'

const studentPlans = {
  free: {
    label: 'Gratuito',
    colorClass: 'plan--free',
    features: [
      { text: 'Explorador de Océanos Azules (versión limitada) — solo algunas áreas de oportunidad', included: true },
      { text: 'Validación básica: similitud general y alertas simples, sin métricas avanzadas', included: true },
      { text: 'Subida de PDF con análisis básico — 1 análisis por día', included: true },
      { text: 'Matchmaking básico — lista por grado/grupo sin filtros avanzados', included: true },
      { text: 'Buscador RAG Institucional — 5 consultas por día', included: true },
      { text: 'Mock Defense — Simulador de defensa oral', included: false },
      { text: 'Detección de colisiones internas en tiempo real', included: false },
      { text: 'Historial personal de progreso', included: false },
    ],
  },
  premium: {
    label: 'Premium',
    colorClass: 'plan--premium',
    features: [
      { text: 'Explorador de Océanos Azules completo — acceso a TODAS las áreas detectadas por densidad', included: true },
      { text: 'Validación avanzada: métricas de innovación + colisiones internas en tiempo real', included: true },
      { text: 'Comparación contra histórico completo sin restricciones', included: true },
      { text: 'Mock Defense ilimitado: entrenamiento oral con el LLM por voz', included: true },
      { text: 'Matchmaking inteligente: filtrado por habilidades, compatibilidad y balance', included: true },
      { text: 'Buscador RAG ilimitado + citas exactas del acervo', included: true },
      { text: 'Historial personal de progreso — defensa oral y originalidad', included: true },
    ],
  },
}

const teacherPlans = {
  free: {
    label: 'Gratuito',
    colorClass: 'plan--free',
    features: [
      { text: 'Dashboard táctico básico — número de equipos, quién no entregó, estado general', included: true },
      { text: 'Centro de revisiones básico — alertas simples de similaridad alta', included: true },
      { text: 'Buscador RAG Institucional — 10 consultas por día', included: true },
      { text: 'Historial básico — solo aprobaciones/rechazos sin explicación IA', included: true },
      { text: 'Dashboard avanzado con saturación por temas y tendencias', included: false },
      { text: 'Triage con alertas por color (plagio, colisión, baja innovación)', included: false },
      { text: 'Gestor de reglas de exclusión', included: false },
      { text: 'Reportes descargables en PDF', included: false },
    ],
  },
  premium: {
    label: 'Premium',
    colorClass: 'plan--premium',
    features: [
      { text: 'Dashboard avanzado — saturación por temas, alertas de colisión, tendencias del semestre', included: true },
      { text: 'Triage completo: alertas por color (Plagio · Colisión · Baja innovación · Propuesta sólida)', included: true },
      { text: 'Gestor de reglas de exclusión — bloquear temas saturados con toggles', included: true },
      { text: 'Historial de decisiones con trazabilidad IA — justificación técnica de cada rechazo', included: true },
      { text: 'Buscador RAG ilimitado + citas exactas — ideal para auditorías ISO/CACEI', included: true },
      { text: 'Reportes descargables en PDF con métricas de innovación y colisiones', included: true },
    ],
  },
}

const alertColors = [
  { color: '#ef4444', label: 'Plagio histórico' },
  { color: '#f97316', label: 'Colisión interna' },
  { color: '#eab308', label: 'Baja innovación' },
  { color: '#22c55e', label: 'Propuesta sólida' },
]

export default function ModeloNegocio() {
  const [tab, setTab] = useState('student')

  const plans = tab === 'student' ? studentPlans : teacherPlans

  return (
    <section id="modelo" className="modelo-section">
      <div className="section-wrapper">
        <p className="eyebrow">Propuesta de modelo de negocio</p>
        <h2 className="section-title">
          Freemium para <span className="accent-cyan">cada rol</span>
        </h2>
        <p className="section-lead">
          Acceso gratuito para todos los usuarios con funciones esenciales.
          El nivel premium desbloquea las capacidades de IA más avanzadas para quienes
          necesitan ventaja académica o auditoría institucional seria.
        </p>

        {/* Role tabs */}
        <div className="modelo-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'student'}
            className={`modelo-tab ${tab === 'student' ? 'modelo-tab--active' : ''}`}
            onClick={() => setTab('student')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            Estudiante
          </button>
          <button
            role="tab"
            aria-selected={tab === 'teacher'}
            className={`modelo-tab ${tab === 'teacher' ? 'modelo-tab--active' : ''}`}
            onClick={() => setTab('teacher')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Docente / Coordinador
          </button>
        </div>

        {/* Plans comparison */}
        <div className="modelo-plans">
          {/* Free plan */}
          <div className={`modelo-plan ${plans.free.colorClass}`}>
            <div className="modelo-plan__header">
              <div className="modelo-plan__tier">
                <span className="badge badge-green">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="4"/></svg>
                  Gratuito
                </span>
              </div>
              <p className="modelo-plan__price">$0</p>
              <p className="modelo-plan__period">para siempre</p>
              <p className="modelo-plan__desc">
                {tab === 'student'
                  ? 'Pensado para que todos puedan usar lo básico sin pagar.'
                  : 'Para que cualquier maestro pueda usar lo esencial.'}
              </p>
            </div>
            <ul className="modelo-plan__features">
              {plans.free.features.map((f, i) => (
                <li key={i} className={`modelo-plan__feature ${f.included ? '' : 'modelo-plan__feature--no'}`}>
                  {f.included
                    ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  }
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Premium plan */}
          <div className={`modelo-plan ${plans.premium.colorClass}`}>
            <div className="modelo-plan__header">
              <div className="modelo-plan__tier">
                <span className="badge badge-cyan">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="4"/></svg>
                  Premium
                </span>
              </div>
              <p className="modelo-plan__price accent-cyan">$100</p>
              <p className="modelo-plan__period">por licencia / ciclo</p>
              <p className="modelo-plan__desc">
                {tab === 'student'
                  ? 'Para quienes quieren ventaja académica real.'
                  : 'Para docentes que necesitan auditoría seria y trazabilidad.'}
              </p>
            </div>
            <ul className="modelo-plan__features">
              {plans.premium.features.map((f, i) => (
                <li key={i} className="modelo-plan__feature">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Alert system (teacher only) */}
        {tab === 'teacher' && (
          <div className="modelo-alerts">
            <p className="modelo-alerts__title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              Sistema de alertas por color — Centro de revisiones (Triage)
            </p>
            <div className="modelo-alerts__grid">
              {alertColors.map((a) => (
                <div key={a.label} className="modelo-alerts__item">
                  <span className="modelo-alerts__dot" style={{ background: a.color, boxShadow: `0 0 8px ${a.color}66` }} />
                  <span className="modelo-alerts__label">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="modelo-footer">
        <div className="modelo-footer__inner">
          <p className="modelo-footer__brand">AcadeRAG</p>
          <p className="modelo-footer__tagline">Ecosistema Móvil Inteligente para la Auditoría Académica</p>
          <div className="modelo-footer__tags">
            <span className="badge badge-cyan">RAG on-premise</span>
            <span className="badge badge-blue">LLM Fine-Tuning</span>
            <span className="badge badge-purple">Minería de Datos</span>
          </div>
        </div>
      </div>
    </section>
  )
}
