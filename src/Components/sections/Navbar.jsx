import './Navbar.css'

const links = [
  { href: '#problema', label: 'Problema' },
  { href: '#justificacion', label: 'Justificación' },
  { href: '#objetivos', label: 'Objetivos' },
  { href: '#alcances', label: 'Alcances' },
  { href: '#modelo', label: 'Modelo de negocio' },
]

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand" aria-label="AcadeRAG inicio">
          Acade<span className="navbar-brand--accent">RAG</span>
        </a>
        <ul className="navbar-links" role="list">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="navbar-link">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#modelo" className="navbar-cta">Ver planes</a>
      </div>
    </nav>
  )
}
