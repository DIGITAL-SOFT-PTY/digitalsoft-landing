import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = ['Servicios', 'Nosotros', 'Equipo', 'Portafolio', 'Contacto']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={scrolled
        ? { background: 'rgba(10,37,64,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }
        : {}
      }
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <Logo size={34} />
          <span className="text-white font-bold text-xl tracking-tight">
            Digital<span style={{ color: '#2F80ED' }}>Soft</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="transition-colors duration-200 text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.7)' }}
              onMouseEnter={e => (e.target.style.color = '#fff')}
              onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.7)')}
            >
              {link}
            </a>
          ))}
          <a
            href="#contacto"
            className="text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
          >
            Hablemos
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white p-1" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '400px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div
          className="px-6 py-5 flex flex-col gap-4"
          style={{ background: 'rgba(10,37,64,0.97)', borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium py-1 transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.75)' }}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="text-white font-semibold px-5 py-3 rounded-full text-center mt-2"
            style={{ background: 'linear-gradient(135deg, #2F80ED, #6C5CE7)' }}
          >
            Hablemos
          </a>
        </div>
      </div>
    </nav>
  )
}
