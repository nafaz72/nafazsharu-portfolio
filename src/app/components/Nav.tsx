import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

const ease = [0.22, 1, 0.36, 1] as const
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const serif = 'Fraunces, Georgia, serif'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  // Over home hero image → dark transparent. All other states → cream frosted.
  const heroMode = isHome && !scrolled

  const pillBg = heroMode ? 'rgba(13, 11, 9, 0.32)' : 'rgba(245, 240, 232, 0.88)'
  const pillBorder = heroMode ? 'rgba(255,255,255,0.1)' : 'rgba(26,21,16,0.1)'
  const textColor = heroMode ? '#F5F0E8' : '#1A1510'
  const mutedColor = heroMode ? 'rgba(245,240,232,0.5)' : 'rgba(26,21,16,0.45)'
  const separatorColor = heroMode ? 'rgba(255,255,255,0.14)' : 'rgba(26,21,16,0.14)'
  const enquireBg = heroMode ? 'rgba(245,240,232,0.08)' : 'rgba(26,21,16,0.06)'
  const enquireBorder = heroMode ? 'rgba(245,240,232,0.14)' : 'rgba(26,21,16,0.14)'

  return (
    <>
      {/* ── Floating pill ──────────────────────────────────── */}
      <div
        style={{
          position: 'fixed',
          top: '1.25rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          width: 'max-content',
          maxWidth: 'calc(100vw - 2rem)',
        }}
      >
        <motion.div
          animate={{ background: pillBg, borderColor: pillBorder }}
          transition={{ duration: 0.45, ease }}
          style={{
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: `1px solid ${pillBorder}`,
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            height: '44px',
            paddingLeft: '1rem',
            paddingRight: '0.5rem',
            gap: 0,
          }}
        >
          {/* Logo */}
          <NavLink to="/">
            <motion.span
              animate={{ color: textColor }}
              transition={{ duration: 0.35 }}
              style={{
                fontFamily: sans,
                fontSize: '0.65rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                display: 'block',
              }}
            >
              Nafaz Sharu
            </motion.span>
          </NavLink>

          {/* Separator */}
          <Separator color={separatorColor} />

          {/* Desktop links */}
          <nav className="hidden md:flex items-center">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className="relative" style={{ fontFamily: sans }}>
                {({ isActive }) => (
                  <motion.span
                    animate={{ color: isActive ? textColor : mutedColor }}
                    whileHover={{ color: textColor }}
                    transition={{ duration: 0.2 }}
                    style={{
                      display: 'block',
                      fontSize: '0.72rem',
                      letterSpacing: '0.04em',
                      padding: '0.4rem 0.875rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="pill-underline"
                        style={{
                          position: 'absolute',
                          bottom: '2px',
                          left: '0.875rem',
                          right: '0.875rem',
                          height: '1px',
                          background: '#8B6B42',
                          borderRadius: '1px',
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                  </motion.span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Separator (desktop only) */}
          <span className="hidden md:block">
            <Separator color={separatorColor} />
          </span>

          {/* Enquire button (desktop) */}
          <NavLink to="/contact" className="hidden md:block" style={{ flexShrink: 0 }}>
            {({ isActive }) => (
              <motion.span
                animate={{
                  background: isActive ? 'rgba(139,107,66,0.15)' : enquireBg,
                  borderColor: isActive ? 'rgba(139,107,66,0.4)' : enquireBorder,
                  color: isActive ? '#8B6B42' : textColor,
                }}
                whileHover={{ background: heroMode ? 'rgba(245,240,232,0.15)' : 'rgba(26,21,16,0.1)' }}
                transition={{ duration: 0.2 }}
                style={{
                  display: 'inline-block',
                  fontFamily: sans,
                  fontSize: '0.65rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '0.4rem 1rem',
                  borderRadius: '9999px',
                  border: `1px solid ${enquireBorder}`,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                Enquire
              </motion.span>
            )}
          </NavLink>

          {/* Mobile hamburger */}
          <motion.button
            animate={{ color: textColor }}
            transition={{ duration: 0.35 }}
            className="md:hidden flex items-center justify-center w-8 h-8 rounded-full ml-1"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', flexShrink: 0 }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </motion.button>
        </motion.div>
      </div>

      {/* ── Mobile overlay ──────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col"
            style={{
              background: 'rgba(245,240,232,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              paddingTop: '4.5rem',
            }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
          >
            <nav className="flex flex-col px-8 gap-0">
              {[{ to: '/', label: 'Home' }, ...links].map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + i * 0.045, duration: 0.5, ease }}
                >
                  <NavLink
                    to={to}
                    className="block py-5"
                    style={{ fontFamily: serif, fontWeight: 200, fontSize: '2rem' }}
                  >
                    {({ isActive }) => (
                      <span style={{ color: isActive ? '#1A1510' : 'rgba(26,21,16,0.3)' }}>
                        {label}
                      </span>
                    )}
                  </NavLink>
                  <div style={{ height: '1px', background: 'rgba(26,21,16,0.07)' }} />
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="px-8 mt-auto pb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32, duration: 0.5 }}
            >
              <p style={{ fontFamily: sans, fontSize: '0.75rem', color: 'rgba(26,21,16,0.3)' }}>
                nafazsharu@gmail.com
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Separator({ color }: { color: string }) {
  return (
    <motion.span
      animate={{ background: color }}
      transition={{ duration: 0.35 }}
      style={{
        display: 'inline-block',
        width: '1px',
        height: '14px',
        margin: '0 0.5rem',
        flexShrink: 0,
      }}
    />
  )
}
