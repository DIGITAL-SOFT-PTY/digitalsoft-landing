import { Github, Linkedin, Twitter, Instagram } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { label: 'Servicios',  href: '#servicios' },
  { label: 'Nosotros',   href: '#nosotros' },
  { label: 'Equipo',     href: '#equipo' },
  { label: 'Portafolio', href: '#portafolio' },
  { label: 'Contacto',   href: '#contacto' },
]

// TODO: Reemplazar href="#" con las URLs reales de redes sociales antes de publicar
const socials = [
  { Icon: Github,    href: '#', label: 'GitHub' },
  { Icon: Linkedin,  href: '#', label: 'LinkedIn' },
  { Icon: Twitter,   href: '#', label: 'Twitter / X' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0A2540', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={34} />
              <span className="text-white font-bold text-xl tracking-tight">
                Digital<span style={{ color: '#2F80ED' }}>Soft</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Equipo híbrido de talento humano e IA, con base en Panamá y proyectos en toda Latinoamérica. Construimos software que importa.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm transition-colors"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={e => (e.target.style.color = '#fff')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.45)')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Contacto</h4>
            <div className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <p>digitalsoft507@gmail.com</p>
              <p>+507 6277-4449</p>
              <p>Panamá, Panamá</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-sm"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.25)' }}
        >
          <p>© {new Date().getFullYear()} DigitalSoft. Todos los derechos reservados.</p>
          <p>Hecho con pasión en Panamá 🇵🇦</p>
        </div>
      </div>
    </footer>
  )
}
