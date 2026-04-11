import { Users, Award, Clock, Rocket, CheckCircle } from 'lucide-react'

const stats = [
  { icon: Users,  value: '50+', label: 'Clientes satisfechos' },
  { icon: Award,  value: '80+', label: 'Proyectos entregados' },
  { icon: Clock,  value: '5+',  label: 'Años de experiencia' },
  { icon: Rocket, value: '98%', label: 'Tasa de satisfacción' },
]

const pillars = [
  'Entregas iterativas — ves progreso cada semana',
  'Código limpio, documentado y tuyo desde el día uno',
  'Soporte post-lanzamiento incluido en cada proyecto',
  'Respuesta directa — sin intermediarios ni burocracia',
]

export default function About() {
  return (
    <section id="nosotros" className="py-28" style={{ background: '#0A2540' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#7bb8f0' }}>
              Quiénes somos
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight tracking-tight">
              Construimos el{' '}
              <span style={{ background: 'linear-gradient(135deg, #2F80ED 0%, #6C5CE7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                futuro digital
              </span>
            </h2>
            <p className="leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Fundada en Panamá, DigitalSoft nació con una convicción: que la tecnología bien aplicada transforma negocios. Combinamos talento humano senior con agentes de IA especializados para entregar soluciones que antes tomaban el doble de tiempo.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Cada proyecto pasa por un proceso probado — desde la arquitectura inicial hasta el soporte post-lanzamiento — con comunicación directa, sprints visibles y entregas que cumplen lo prometido.
            </p>

            <ul className="space-y-3 mb-10">
              {pillars.map(item => (
                <li key={item} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#2F80ED' }} />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contacto"
              className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:scale-105 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
            >
              Trabaja con nosotros
            </a>
          </div>

          {/* Right — stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl p-7 text-center transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)'; e.currentTarget.style.border = '1px solid rgba(47,128,237,0.3)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.12)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(47,128,237,0.12)' }}>
                  <Icon className="w-5 h-5" style={{ color: '#2F80ED' }} />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{value}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</div>
              </div>
            ))}

            {/* Wide accent card */}
            <div
              className="col-span-2 rounded-2xl p-6 flex items-center gap-4"
              style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.15), rgba(108,92,231,0.1))', border: '1px solid rgba(47,128,237,0.2)' }}
            >
              <Rocket className="w-8 h-8 flex-shrink-0" style={{ color: '#2F80ED' }} />
              <div>
                <div className="text-white font-semibold">Listos para tu próximo proyecto</div>
                <div className="text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>Respondemos en menos de 24 horas.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
