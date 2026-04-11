import { MessageSquare, FileText, Code2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consulta gratuita',
    desc: 'Conversamos sobre tu idea, entendemos el problema y definimos el alcance del proyecto sin costo ni compromiso.',
    iconBg: 'rgba(47,128,237,0.1)',
    iconColor: '#2F80ED',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Propuesta técnica',
    desc: 'En 48h te entregamos arquitectura recomendada, stack tecnológico, estimación de tiempo y presupuesto detallado.',
    iconBg: 'rgba(108,92,231,0.1)',
    iconColor: '#6C5CE7',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Desarrollo ágil',
    desc: 'Sprints de 1-2 semanas con demos y feedback continuo. Ves el avance real desde el primer día de trabajo.',
    iconBg: 'rgba(47,128,237,0.1)',
    iconColor: '#2F80ED',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Entrega y soporte',
    desc: 'Lanzamos a producción y te acompañamos post-lanzamiento con soporte incluido para que todo funcione perfecto.',
    iconBg: 'rgba(108,92,231,0.1)',
    iconColor: '#6C5CE7',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="py-28" style={{ background: '#F2F4F7' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#2F80ED' }}>
            Cómo trabajamos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: '#0A2540' }}>
            Nuestro proceso de desarrollo
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Cuatro pasos claros, sin sorpresas. Sabés exactamente qué pasa en cada etapa de tu proyecto.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ number, icon: Icon, title, desc, iconBg, iconColor }, i) => (
            <div
              key={title}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 cursor-default reveal reveal-delay-${i + 1}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(10,37,64,0.07)',
                boxShadow: '0 1px 4px rgba(10,37,64,0.05)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(47,128,237,0.12)'; e.currentTarget.style.border = '1px solid rgba(47,128,237,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(10,37,64,0.05)';   e.currentTarget.style.border = '1px solid rgba(10,37,64,0.07)' }}
            >
              {/* Step number — decorative background */}
              <div
                className="absolute top-6 right-7 text-6xl font-bold leading-none select-none pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  opacity: 0.08,
                }}
              >
                {number}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: iconBg }}>
                <Icon className="w-5 h-5" style={{ color: iconColor }} />
              </div>

              {/* Step label */}
              <span
                className="inline-block text-xs font-semibold uppercase tracking-wider mb-2"
                style={{ color: iconColor }}
              >
                Paso {number}
              </span>

              <h3 className="font-semibold text-lg mb-3" style={{ color: '#0A2540' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
