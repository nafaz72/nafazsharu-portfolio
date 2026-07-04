import { Link } from 'react-router'
import { Instagram, Linkedin, X } from 'lucide-react'

const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const serif = 'Fraunces, Georgia, serif'

const CREAM = '#F5F0E8'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'

export function Footer() {
  return (
    <footer style={{ background: DARK, borderTop: `1px solid rgba(245,240,232,0.05)` }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          <div>
            <p className="tracking-[0.22em] text-xs uppercase mb-5" style={{ color: 'rgba(245,240,232,0.25)', fontFamily: sans }}>
              Nafaz Sharu
            </p>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(245,240,232,0.3)', fontFamily: sans }}>
              Photorealistic 3D environment artist. Serving architects, developers, and brands worldwide.
            </p>
          </div>

          <div>
            <p className="tracking-[0.15em] text-xs uppercase mb-5" style={{ color: 'rgba(245,240,232,0.2)', fontFamily: sans }}>
              Pages
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/work', label: 'Work' },
                { to: '/about', label: 'About' },
                { to: '/services', label: 'Services' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm w-fit transition-colors duration-200"
                  style={{ color: 'rgba(245,240,232,0.3)', fontFamily: sans }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.75)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.3)')}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="tracking-[0.15em] text-xs uppercase mb-5" style={{ color: 'rgba(245,240,232,0.2)', fontFamily: sans }}>
              Connect
            </p>
            <div className="flex flex-col gap-2 mb-7">
              <a
                href="mailto:nafazsharu@gmail.com"
                className="text-sm w-fit transition-colors duration-200"
                style={{ color: 'rgba(245,240,232,0.3)', fontFamily: sans }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.75)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.3)')}
              >
                nafazsharu@gmail.com
              </a>
              <p className="text-xs" style={{ color: 'rgba(245,240,232,0.18)', fontFamily: sans }}>London · Available Globally</p>
            </div>
            <div className="flex gap-4">
              {[
                { href: 'https://www.instagram.com/nafazsharu', Icon: Instagram, label: 'Instagram' },
                { href: 'https://www.linkedin.com/', Icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://x.com/nf_theartist', Icon: X, label: 'X' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition-colors duration-200"
                  style={{ color: 'rgba(245,240,232,0.2)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.65)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.2)')}
                >
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(245,240,232,0.05)' }}>
          <p className="text-xs" style={{ color: 'rgba(245,240,232,0.15)', fontFamily: sans }}>
            © {new Date().getFullYear()} Nafaz Sharu. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(245,240,232,0.1)', fontFamily: sans }}>
            Environment Artist · 3D Visualisation · London
          </p>
        </div>
      </div>
    </footer>
  )
}
