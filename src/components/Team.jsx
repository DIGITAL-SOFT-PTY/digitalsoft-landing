import { User, Bot, Cpu, BrainCircuit, Sparkles, BarChart3, ShieldCheck } from 'lucide-react'

const members = [
  {
    type: 'human',
    name: 'Samuel Vásquez',
    role: 'CEO & Founder',
    desc: 'Visionario detrás de DigitalSoft. Lidera la estrategia tecnológica y el crecimiento del equipo con más de 5 años construyendo soluciones de impacto real.',
    gradient: 'linear-gradient(135deg, #2F80ED, #6C5CE7)',
    glow: 'rgba(47,128,237,0.2)',
  },
  {
    type: 'ai',
    name: 'ARIA',
    role: 'AI Research & Innovation Agent',
    desc: 'Especialista en investigación tecnológica y análisis de tendencias. Detecta oportunidades de innovación y propone arquitecturas de vanguardia para cada proyecto.',
    gradient: 'linear-gradient(135deg, #6C5CE7, #a78bfa)',
    glow: 'rgba(108,92,231,0.2)',
    AiIcon: BrainCircuit,
  },
  {
    type: 'ai',
    name: 'NEXUS',
    role: 'Full-Stack Development Agent',
    desc: 'Agente experto en desarrollo frontend y backend. Genera código limpio, escalable y optimizado en múltiples lenguajes y frameworks modernos.',
    gradient: 'linear-gradient(135deg, #2F80ED, #0ea5e9)',
    glow: 'rgba(47,128,237,0.2)',
    AiIcon: Cpu,
  },
  {
    type: 'ai',
    name: 'LYRA',
    role: 'UX/UI Design Agent',
    desc: 'Diseña interfaces intuitivas y visualmente atractivas centradas en la experiencia de usuario. Convierte ideas abstractas en prototipos listos para producción.',
    gradient: 'linear-gradient(135deg, #e879f9, #6C5CE7)',
    glow: 'rgba(232,121,249,0.18)',
    AiIcon: Sparkles,
  },
  {
    type: 'ai',
    name: 'TITAN',
    role: 'DevOps & Security Agent',
    desc: 'Gestiona infraestructura en la nube, pipelines CI/CD y auditorías de seguridad. Garantiza disponibilidad, seguridad y escalabilidad de los sistemas.',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    glow: 'rgba(245,158,11,0.18)',
    AiIcon: ShieldCheck,
  },
  {
    type: 'ai',
    name: 'SAGE',
    role: 'Business Analytics Agent',
    desc: 'Analiza métricas clave, tendencias de mercado y datos operativos para transformar números en decisiones estratégicas con alto impacto en el negocio.',
    gradient: 'linear-gradient(135deg, #10b981, #2F80ED)',
    glow: 'rgba(16,185,129,0.18)',
    AiIcon: BarChart3,
  },
]

function HumanAvatar({ gradient, glow }) {
  return (
    <div className="relative mx-auto mb-6" style={{ width: 96, height: 96 }}>
      <div className="absolute inset-0 rounded-full" style={{ background: glow, filter: 'blur(14px)', transform: 'scale(1.25)' }} />
      <div
        className="relative w-24 h-24 rounded-full flex items-end justify-center overflow-hidden"
        style={{ background: gradient, border: '2px solid rgba(255,255,255,0.2)' }}
      >
        <div className="absolute bottom-0 w-16 h-12 rounded-t-full" style={{ background: 'rgba(0,0,0,0.3)' }} />
        <div className="absolute top-5 w-10 h-10 rounded-full"     style={{ background: 'rgba(0,0,0,0.3)' }} />
      </div>
    </div>
  )
}

function BotAvatar({ gradient, glow, AiIcon }) {
  return (
    <div className="relative mx-auto mb-6" style={{ width: 96, height: 96 }}>
      <div className="absolute inset-0 rounded-full" style={{ background: glow, filter: 'blur(14px)', transform: 'scale(1.25)' }} />
      <div
        className="relative w-24 h-24 rounded-full flex items-center justify-center"
        style={{ background: gradient, border: '2px solid rgba(255,255,255,0.2)' }}
      >
        <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-1.5" style={{ background: 'rgba(0,0,0,0.25)' }}>
          <AiIcon className="text-white w-6 h-6" />
          <div className="flex gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />
            <span className="w-1.5 h-1.5 rounded-full bg-white opacity-80" />
          </div>
        </div>
      </div>
      {/* AI badge */}
      <div
        className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)', border: '2px solid #F2F4F7' }}
      >
        <Bot className="text-white w-3.5 h-3.5" />
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <section id="equipo" className="py-28" style={{ background: '#F2F4F7' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#2F80ED' }}>
            Las personas detrás
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: '#0A2540' }}>
            El equipo de{' '}
            <span style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              DigitalSoft
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748b' }}>
            Un equipo híbrido de talento humano e inteligencia artificial trabajando juntos para hacer realidad tu visión.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((m) => (
            <div
              key={m.name}
              className="group relative rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1"
              style={{ background: '#FFFFFF', border: '1px solid rgba(10,37,64,0.07)', boxShadow: '0 1px 4px rgba(10,37,64,0.05)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(47,128,237,0.12)'; e.currentTarget.style.border = '1px solid rgba(47,128,237,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(10,37,64,0.05)';   e.currentTarget.style.border = '1px solid rgba(10,37,64,0.07)' }}
            >
              {m.type === 'human'
                ? <HumanAvatar gradient={m.gradient} glow={m.glow} />
                : <BotAvatar gradient={m.gradient} glow={m.glow} AiIcon={m.AiIcon} />
              }

              {/* Type badge */}
              {m.type === 'ai' ? (
                <div
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold mb-3"
                  style={{ background: 'rgba(47,128,237,0.08)', border: '1px solid rgba(47,128,237,0.18)', color: '#2F80ED' }}
                >
                  <Bot className="w-3 h-3" /> AI Agent
                </div>
              ) : (
                <div
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold mb-3"
                  style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.18)', color: '#10b981' }}
                >
                  <User className="w-3 h-3" /> Founder
                </div>
              )}

              <h3 className="font-bold text-xl mb-1" style={{ color: '#0A2540' }}>{m.name}</h3>
              <p
                className="text-sm font-semibold mb-4"
                style={{ background: m.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                {m.role}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
