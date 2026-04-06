import { ExternalLink } from 'lucide-react'

const projects = [
  { title: 'ERP Empresarial',       desc: 'Sistema de gestión integral para empresa de logística con módulos de inventario, ventas y RRHH.',                              tags: ['React', 'Node.js', 'PostgreSQL'],   accent: '#2F80ED' },
  { title: 'E-Commerce Platform',   desc: 'Plataforma de comercio electrónico con pagos integrados, gestión de stock y panel de analytics en tiempo real.',                tags: ['Next.js', 'Stripe', 'MongoDB'],     accent: '#6C5CE7' },
  { title: 'App de Salud',          desc: 'Aplicación móvil para seguimiento de métricas de salud, citas médicas y teleconsultas con médicos.',                           tags: ['React Native', 'Firebase', 'WebRTC'], accent: '#10b981' },
  { title: 'Dashboard Analytics',   desc: 'Panel de control en tiempo real con visualizaciones avanzadas de datos para cadena de retail.',                                 tags: ['Vue.js', 'D3.js', 'Python'],        accent: '#f59e0b' },
  { title: 'Plataforma Fintech',    desc: 'Sistema bancario para gestión de cuentas, transferencias internacionales y reportes financieros automatizados.',                tags: ['Java', 'Spring Boot', 'React'],     accent: '#2F80ED' },
  { title: 'LMS Educativo',         desc: 'Portal educativo completo con cursos en video, evaluaciones interactivas, certificados y panel docente.',                       tags: ['Laravel', 'Vue.js', 'MySQL'],       accent: '#6C5CE7' },
]

export default function Portfolio() {
  return (
    <section id="portafolio" className="py-28" style={{ background: '#0A2540' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#7bb8f0' }}>
            Nuestro trabajo
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4 tracking-tight">
            Portafolio
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Proyectos que hablan por sí solos. Soluciones reales para desafíos reales.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(({ title, desc, tags, accent }) => (
            <div
              key={title}
              className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => { e.currentTarget.style.border = '1px solid rgba(47,128,237,0.3)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
              onMouseLeave={e => { e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
            >
              {/* Accent top bar */}
              <div className="h-1 w-full" style={{ background: accent }} />

              <div className="p-7">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-white font-semibold text-lg leading-snug">{title}</h3>
                  <ExternalLink className="w-4 h-4 flex-shrink-0 mt-0.5 ml-3 transition-colors" style={{ color: 'rgba(255,255,255,0.25)' }} />
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.55)' }}>{desc}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.55)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
