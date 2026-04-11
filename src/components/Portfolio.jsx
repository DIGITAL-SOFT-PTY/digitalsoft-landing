import { ExternalLink } from 'lucide-react'

const projects = [
  { title: 'ERP Empresarial',       industry: 'Logística',  desc: 'Sistema integral para empresa logística con módulos de inventario, ventas y RRHH. Redujo el tiempo de cierre mensual de 5 días a 6 horas.',             tags: ['React', 'Node.js', 'PostgreSQL'],     accent: '#2F80ED', featured: true },
  { title: 'E-Commerce Platform',   industry: 'Retail',     desc: 'Plataforma B2C con pagos integrados, stock en tiempo real y analytics. Procesando +$120K/mes en transacciones desde el lanzamiento.',                    tags: ['Next.js', 'Stripe', 'MongoDB'],       accent: '#6C5CE7' },
  { title: 'App de Salud',          industry: 'Salud',      desc: 'App móvil para seguimiento de métricas de salud, agendado de citas y teleconsultas médicas. Más de 3.000 usuarios activos en su primer trimestre.',       tags: ['React Native', 'Firebase', 'WebRTC'], accent: '#10b981' },
  { title: 'Dashboard Analytics',   industry: 'Retail',     desc: 'Panel en tiempo real con visualizaciones D3.js para cadena con 40+ tiendas. Reemplazó 3 reportes manuales semanales que tomaban horas.',                  tags: ['Vue.js', 'D3.js', 'Python'],          accent: '#f59e0b' },
  { title: 'Plataforma Fintech',    industry: 'Finanzas',   desc: 'Sistema para gestión de cuentas y transferencias internacionales con cumplimiento regulatorio. Disponibilidad 99.9% desde producción.',                   tags: ['Java', 'Spring Boot', 'React'],       accent: '#2F80ED' },
  { title: 'LMS Educativo',         industry: 'Educación',  desc: 'Portal con cursos en video, evaluaciones interactivas y certificados. Más de 500 estudiantes activos y 98% de tasa de finalización.',                    tags: ['Laravel', 'Vue.js', 'MySQL'],         accent: '#6C5CE7' },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ title, desc, tags, accent, industry, featured }) => (
            <div
              key={title}
              className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{
                background: featured ? 'rgba(47,128,237,0.07)' : 'rgba(255,255,255,0.04)',
                border: featured ? '1px solid rgba(47,128,237,0.25)' : '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => { e.currentTarget.style.border = '1px solid rgba(47,128,237,0.35)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
              onMouseLeave={e => {
                e.currentTarget.style.border = featured ? '1px solid rgba(47,128,237,0.25)' : '1px solid rgba(255,255,255,0.07)'
                e.currentTarget.style.background = featured ? 'rgba(47,128,237,0.07)' : 'rgba(255,255,255,0.04)'
              }}
            >
              {/* Accent top bar */}
              <div className="h-1.5 w-full" style={{ background: accent }} />

              <div className="p-7">
                {/* Industry badge */}
                <span
                  className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3"
                  style={{ background: `${accent}22`, color: accent, border: `1px solid ${accent}44` }}
                >
                  {industry}
                </span>

                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-white font-semibold text-lg leading-snug">
                    {title}
                    {featured && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 align-middle"
                        style={{ background: 'rgba(47,128,237,0.18)', color: '#7bb8f0', border: '1px solid rgba(47,128,237,0.3)' }}
                      >
                        Destacado
                      </span>
                    )}
                  </h3>
                  <ExternalLink className="w-4 h-4 flex-shrink-0 mt-0.5 ml-3 transition-colors" style={{ color: 'rgba(255,255,255,0.55)' }} />
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>{desc}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.75)' }}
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
