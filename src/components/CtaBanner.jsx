import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react'

export default function CtaBanner() {
  return (
    <section className="py-10 px-6" style={{ background: '#0A2540' }}>
      <div className="max-w-5xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden px-8 py-16 md:px-16 text-center"
          style={{
            background: 'linear-gradient(135deg, #0d2d50 0%, #0a2540 50%, #0e1f38 100%)',
            border: '1px solid rgba(47,128,237,0.25)',
          }}
        >
          {/* Background glow blobs */}
          <div className="absolute rounded-full" style={{ width: 400, height: 400, top: '-30%',    left: '-10%', background: 'rgba(47,128,237,0.14)',  filter: 'blur(80px)', pointerEvents: 'none' }} />
          <div className="absolute rounded-full" style={{ width: 300, height: 300, bottom: '-20%', right: '-5%', background: 'rgba(108,92,231,0.12)', filter: 'blur(80px)', pointerEvents: 'none' }} />

          {/* Grid */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'linear-gradient(rgba(47,128,237,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(47,128,237,0.18) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-6"
              style={{ background: 'rgba(47,128,237,0.12)', border: '1px solid rgba(47,128,237,0.28)', color: '#7bb8f0' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Tu proyecto, potenciado por IA
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
              ¿Listo para llevar tu negocio<br className="hidden md:block" /> al{' '}
              <span style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                siguiente nivel?
              </span>
            </h2>

            <p className="text-lg max-w-xl mx-auto mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Convertimos tu idea en una solución tecnológica real. Sin rodeos, sin burocracia — solo resultados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
              >
                Iniciar proyecto <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portafolio"
                className="inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105"
                style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)' }}
              >
                Ver portafolio
              </a>
            </div>

            <div
              className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
            >
              {['Respuesta en menos de 24h', 'Primera consulta sin costo', 'Sin compromisos de contrato'].map(item => (
                <span key={item} className="flex items-center gap-1.5 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#2F80ED' }} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
