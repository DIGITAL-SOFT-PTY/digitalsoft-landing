import { Globe, Code2, Smartphone, Database, LineChart, ShieldCheck } from 'lucide-react'

const services = [
  { icon: Globe,       title: 'Desarrollo Web',    desc: 'Sitios y aplicaciones web modernas, rápidas y escalables construidas con las últimas tecnologías del ecosistema.', iconBg: 'rgba(47,128,237,0.1)',   iconColor: '#2F80ED' },
  { icon: Code2,       title: 'Software a Medida', desc: 'Soluciones personalizadas diseñadas exactamente para los procesos y necesidades únicas de tu empresa.',           iconBg: 'rgba(108,92,231,0.1)',  iconColor: '#6C5CE7' },
  { icon: Smartphone,  title: 'Apps Móviles',      desc: 'Aplicaciones nativas e híbridas para iOS y Android con interfaces fluidas y experiencias de usuario excepcionales.',iconBg: 'rgba(47,128,237,0.1)',   iconColor: '#2F80ED' },
  { icon: Database,    title: 'Bases de Datos',    desc: 'Diseño, migración y optimización de bases de datos relacionales y NoSQL para entornos de alto rendimiento.',       iconBg: 'rgba(108,92,231,0.1)',  iconColor: '#6C5CE7' },
  { icon: LineChart,   title: 'Consultoría IT',    desc: 'Asesoramiento estratégico para tomar las mejores decisiones tecnológicas y acelerar la transformación digital.',   iconBg: 'rgba(47,128,237,0.1)',   iconColor: '#2F80ED' },
  { icon: ShieldCheck, title: 'Ciberseguridad',    desc: 'Protegemos tu infraestructura y datos sensibles con auditorías, pentest y soluciones de seguridad robustas.',      iconBg: 'rgba(108,92,231,0.1)',  iconColor: '#6C5CE7' },
]

export default function Services() {
  return (
    <section id="servicios" className="py-28" style={{ background: '#F2F4F7' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: '#2F80ED' }}
          >
            Lo que hacemos
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-3 mb-4 tracking-tight"
            style={{ color: '#0A2540' }}
          >
            Nuestros Servicios
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Seis especialidades, un solo equipo. Desde la primera línea de código hasta el servidor en producción.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, iconBg, iconColor }) => (
            <div
              key={title}
              className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 cursor-default"
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(10,37,64,0.07)',
                boxShadow: '0 1px 4px rgba(10,37,64,0.05)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(47,128,237,0.12)'; e.currentTarget.style.border = '1px solid rgba(47,128,237,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(10,37,64,0.05)';   e.currentTarget.style.border = '1px solid rgba(10,37,64,0.07)' }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: iconBg }}>
                <Icon style={{ color: iconColor }} className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg mb-3" style={{ color: '#0A2540' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
