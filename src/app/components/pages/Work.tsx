import { useState, useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data/projects'

const serif = 'Fraunces, Georgia, serif'
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const ease = [0.22, 1, 0.36, 1] as const

const CREAM = '#F5F0E8'
const CREAM_ALT = '#EBE5DA'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'
const ACCENT = '#8B6B42'

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Brand', 'Mixed-Use'] as const

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 34 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: reduceMotion ? 0.2 : 0.68, delay: reduceMotion ? 0 : delay + 0.04, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Work() {
  const [active, setActive] = useState<string>('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <div style={{ background: CREAM, minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── Header ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-16" style={{ borderBottom: `1px solid rgba(26,21,16,0.08)` }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="text-xs tracking-[0.25em] uppercase mb-5"
          style={{ color: MUTED, fontFamily: sans }}
        >
          Selected Projects
        </motion.p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(3rem, 8vw, 6rem)', color: DARK, lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            Work
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: MUTED, fontFamily: sans }}
          >
            Photorealistic environments spanning residential, commercial, brand, and mixed-use commissions worldwide.
          </motion.p>
        </div>
      </div>

      {/* ── Filter ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-14 flex flex-wrap items-center gap-3">
        {CATEGORIES.map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 * i, ease }}
            onClick={() => setActive(cat)}
            className="px-4 py-1.5 text-xs tracking-[0.12em] uppercase transition-all duration-200"
            style={{
              fontFamily: sans,
              background: active === cat ? DARK : 'transparent',
              color: active === cat ? CREAM : MUTED,
              border: '1px solid',
              borderColor: active === cat ? DARK : 'rgba(26,21,16,0.18)',
            }}
          >
            {cat}
          </motion.button>
        ))}
        <span className="ml-auto text-xs" style={{ color: 'rgba(26,21,16,0.3)', fontFamily: sans }}>
          {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Grid ───────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        {filtered.length > 0 && (
          <FadeUp><HeroCard project={filtered[0]} /></FadeUp>
        )}
        {filtered.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {filtered.slice(1).map((project, i) => (
              <FadeUp key={project.id} delay={i * 0.08}>
                <StandardCard project={project} />
              </FadeUp>
            ))}
          </div>
        )}
        {filtered.length === 0 && (
          <div className="py-40 text-center">
            <p style={{ color: MUTED, fontFamily: sans, fontSize: '0.875rem' }}>No projects in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function HeroCard({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.id}`} className="group block relative overflow-hidden" style={{ aspectRatio: '21/8', minHeight: 320 }}>
      <img
        src={project.coverImage.replace('w=1200', 'w=2400')}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,21,16,0.8) 0%, rgba(26,21,16,0.05) 50%, transparent 100%)' }} />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(26,21,16,0.18)' }} />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-6 sm:px-8 lg:px-10 pb-8 lg:pb-10">
        <div style={{ maxWidth: '34rem' }}>
          <div className="flex items-center gap-3 mb-2">
            {[project.category, project.location, String(project.year)].map((v, i) => (
              <span key={i} className="flex items-center gap-3">
                {i > 0 && <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.4rem' }}>●</span>}
                <p className="text-xs tracking-[0.12em] uppercase" style={{ fontFamily: sans, color: 'rgba(255,255,255,0.45)' }}>{v}</p>
              </span>
            ))}
          </div>
          <h2 style={{ fontFamily: serif, fontWeight: 300, fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', color: '#ffffff', lineHeight: 1.1 }}>
            {project.title}
          </h2>
        </div>
        <span
          className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase pb-1 shrink-0 mb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ color: '#ffffff', fontFamily: sans, borderBottom: '1px solid rgba(255,255,255,0.4)' }}
        >
          Open <ArrowRight size={11} />
        </span>
      </div>
    </Link>
  )
}

function StandardCard({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.id}`} className="group block">
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(26,21,16,0.22)' }} />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase px-5 py-2.5" style={{ background: CREAM, color: DARK, fontFamily: sans }}>
            View Project <ArrowRight size={11} />
          </span>
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pt-5 pb-2" style={{ borderTop: `1px solid rgba(26,21,16,0.08)`, marginTop: '1px' }}>
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <p className="text-xs tracking-[0.1em] uppercase" style={{ fontFamily: sans, color: 'rgba(26,21,16,0.35)' }}>{project.category}</p>
            <span style={{ color: 'rgba(26,21,16,0.2)', fontSize: '0.35rem' }}>●</span>
            <p className="text-xs tracking-[0.1em] uppercase" style={{ fontFamily: sans, color: 'rgba(26,21,16,0.35)' }}>{project.year}</p>
          </div>
          <h3 style={{ fontFamily: serif, fontWeight: 400, fontSize: '1.125rem', color: DARK }}>{project.title}</h3>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: MUTED, fontFamily: sans, maxWidth: '28ch' }}>{project.summary}</p>
        </div>
        <ArrowRight size={14} className="mt-1 shrink-0 transition-all duration-300 group-hover:translate-x-1 opacity-30 group-hover:opacity-70" style={{ color: DARK }} />
      </div>
    </Link>
  )
}
