import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react'

// ── EmailJS config ─────────────────────────────────────────────────────────
// 1. Crea una cuenta en https://emailjs.com
// 2. Reemplazá los valores de abajo con los tuyos:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'    // ej: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'   // ej: 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'    // ej: 'abcXYZ123...'
// ──────────────────────────────────────────────────────────────────────────

const contactInfo = [
  { icon: Mail,   label: 'Email',     value: 'digitalsoft507@gmail.com' },
  { icon: Phone,  label: 'Teléfono',  value: '+507 6277-4449' },
  { icon: MapPin, label: 'Ubicación', value: 'Panamá, Panamá' },
]

const inputStyle = {
  background: '#FFFFFF',
  border: '1px solid rgba(10,37,64,0.12)',
  color: '#1C1C1E',
}
const inputClass = 'w-full px-4 py-3 rounded-xl placeholder-slate-400 outline-none transition-all text-sm focus:ring-2 focus:ring-[#2F80ED]/30'

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="py-28" style={{ background: '#F2F4F7' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: '#2F80ED' }}>
            Hablemos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 tracking-tight" style={{ color: '#0A2540' }}>
            Contacto
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748b' }}>
            ¿Tenés un proyecto en mente? Contanos y te respondemos en menos de 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Info — 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl p-5"
                style={{ background: '#FFFFFF', border: '1px solid rgba(10,37,64,0.07)', boxShadow: '0 1px 4px rgba(10,37,64,0.05)' }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(47,128,237,0.08)' }}>
                  <Icon className="w-5 h-5" style={{ color: '#2F80ED' }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: '#94a3b8' }}>{label}</p>
                  <p className="font-medium text-sm" style={{ color: '#0A2540' }}>{value}</p>
                </div>
              </div>
            ))}

            <div
              className="rounded-2xl p-6 mt-2"
              style={{ background: 'linear-gradient(135deg, rgba(47,128,237,0.08), rgba(108,92,231,0.06))', border: '1px solid rgba(47,128,237,0.15)' }}
            >
              <p className="font-semibold mb-1" style={{ color: '#0A2540' }}>¿Preferís una reunión?</p>
              <p className="text-sm" style={{ color: '#64748b' }}>Podemos agendar una videollamada sin costo para entender tu proyecto en detalle.</p>
            </div>
          </div>

          {/* Form — 3 cols */}
          <form ref={formRef} onSubmit={handleSubmit} className="lg:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="from_name"  required placeholder="Tu nombre"  className={inputClass} style={inputStyle} />
              <input name="from_email" type="email" required placeholder="Tu email" className={inputClass} style={inputStyle} />
            </div>
            <input name="subject" required placeholder="Asunto" className={inputClass} style={inputStyle} />
            <select
              name="service"
              defaultValue=""
              className={inputClass}
              style={{ ...inputStyle, color: '#94a3b8' }}
            >
              <option value="" disabled>Servicio de interés (opcional)</option>
              <option value="web"        style={{ color: '#1C1C1E' }}>Desarrollo Web</option>
              <option value="software"   style={{ color: '#1C1C1E' }}>Software a Medida</option>
              <option value="mobile"     style={{ color: '#1C1C1E' }}>App Móvil</option>
              <option value="databases"  style={{ color: '#1C1C1E' }}>Bases de Datos</option>
              <option value="consulting" style={{ color: '#1C1C1E' }}>Consultoría IT</option>
              <option value="security"   style={{ color: '#1C1C1E' }}>Ciberseguridad</option>
              <option value="other"      style={{ color: '#1C1C1E' }}>Otro</option>
            </select>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Contanos sobre tu proyecto..."
              className={`${inputClass} resize-none`}
              style={inputStyle}
            />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full flex items-center justify-center gap-2 text-white font-semibold py-4 rounded-xl transition-all hover:opacity-90 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
            >
              {status === 'sending'
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Enviando...</>
                : <><Send className="w-4 h-4" /> Enviar mensaje</>
              }
            </button>

            {status === 'success' && (
              <p className="text-emerald-600 text-sm text-center py-2">¡Mensaje enviado! Te responderemos pronto.</p>
            )}
            {status === 'error' && (
              <p className="text-red-500 text-sm text-center py-2">Hubo un error. Intentá de nuevo o escribinos directamente.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
