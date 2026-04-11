import { useEffect, useRef, useState, Fragment } from 'react'
import { ArrowRight, ChevronDown, Zap } from 'lucide-react'

/* ── Animated counter ─────────────────────────────────────────────────── */
function CountUp({ target, suffix = '', duration = 2200 }) {
  const [count, setCount] = useState(0)
  const ref  = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) {
        done.current = true
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setCount(Math.floor(ease * target))
          if (p < 1) requestAnimationFrame(tick)
          else setCount(target)
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

/* ── Floating code particles ──────────────────────────────────────────── */
const PARTICLES = [
  { code: '</>', left: '4%',  bottom: '25%', delay: '0s',    dur: '9s'   },
  { code: 'const', left: '9%', bottom: '45%', delay: '2.5s', dur: '11s' },
  { code: '{ }', left: '5%',  bottom: '14%', delay: '5s',    dur: '8s'   },
  { code: '=>',  left: '82%', bottom: '30%', delay: '1.2s',  dur: '10s'  },
  { code: 'async', left: '88%', bottom: '50%', delay: '3.8s', dur: '12s' },
  { code: '0101', left: '75%', bottom: '17%', delay: '0.5s', dur: '9.5s' },
  { code: 'AI',  left: '50%', bottom: '10%', delay: '4s',    dur: '13s'  },
  { code: '[]',  left: '38%', bottom: '34%', delay: '6.5s',  dur: '8.5s' },
]

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#0A2540' }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(47,128,237,0.3) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, #0A2540 100%)' }}
      />

      {/* Glow blobs */}
      <div className="absolute rounded-full" style={{ width: 640, height: 640, top: '5%',   left: '-15%', background: 'rgba(47,128,237,0.1)',  filter: 'blur(110px)' }} />
      <div className="absolute rounded-full" style={{ width: 500, height: 500, bottom: '5%', right: '-10%', background: 'rgba(108,92,231,0.1)', filter: 'blur(110px)' }} />
      <div className="absolute rounded-full" style={{ width: 300, height: 300, top: '40%',  left: '50%', transform: 'translateX(-50%)', background: 'rgba(47,128,237,0.06)', filter: 'blur(80px)' }} />

      {/* Floating particles */}
      {PARTICLES.map(({ code, left, bottom, delay, dur }) => (
        <span key={code + left} className="code-particle" style={{ left, bottom, animationDelay: delay, animationDuration: dur }}>
          {code}
        </span>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-24">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium mb-8"
          style={{ background: 'rgba(47,128,237,0.1)', border: '1px solid rgba(47,128,237,0.25)', color: '#7bb8f0' }}
        >
          <Zap className="w-3.5 h-3.5" />
          Equipo híbrido: humanos + agentes de IA
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          Transformamos ideas <br className="hidden md:block" />en{' '}
          <span style={{ background: 'linear-gradient(135deg, #2F80ED 0%, #6C5CE7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            software real
          </span>
        </h1>

        {/* Sub */}
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Desarrollamos software a medida potenciado por un equipo híbrido de desarrolladores humanos e inteligencia artificial — más velocidad, mejor calidad, resultados reales.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
          >
            Ver servicios <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#portafolio"
            className="inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105"
            style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)' }}
          >
            Ver portafolio
          </a>
        </div>

        {/* Stats strip with animated counters */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14 py-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          {[
            { target: 50,  suffix: '+', label: 'Clientes' },
            { target: 80,  suffix: '+', label: 'Proyectos' },
            { target: 5,   suffix: '+', label: 'Años de exp.' },
            { target: 98,  suffix: '%', label: 'Satisfacción' },
          ].map(({ target, suffix, label }, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <div className="hidden sm:block self-stretch" style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
              )}
              <div className="text-center">
                <div className="text-3xl font-bold text-white">
                  <CountUp target={target} suffix={suffix} />
                </div>
                <div className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a href="#servicios" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}
        onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  )
}
