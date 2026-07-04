import { useRef } from 'react'
import { useParams, Link } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform, useInView, useReducedMotion } from 'motion/react'
import { projects } from '../data/projects'

const serif = 'Fraunces, Georgia, serif'
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const ease = [0.22, 1, 0.36, 1] as const

const CREAM = '#F5F0E8'
const CREAM_ALT = '#EBE5DA'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'
const ACCENT = '#8B6B42'

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  const reduceMotion = useReducedMotion()
  return (
    <motion.div ref={ref} initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 34 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: reduceMotion ? 0.2 : 0.68, delay: reduceMotion ? 0 : delay + 0.04, ease }}>
      {children}
    </motion.div>
  )
}

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find(p => p.id === id)
  const idx = projects.findIndex(p => p.id === id)
  const prev = idx > 0 ? projects[idx - 1] : null
  const next = idx < projects.length - 1 ? projects[idx + 1] : null

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const reduceMotion = useReducedMotion()

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center" style={{ minHeight: '100vh', background: CREAM, paddingTop: '80px' }}>
        <p style={{ fontFamily: sans, color: MUTED, marginBottom: '1.5rem' }}>Project not found.</p>
        <Link to="/work" className="inline-flex items-center gap-2 text-xs tracking-wide uppercase" style={{ color: DARK, fontFamily: sans }}>
          <ArrowLeft size={13} /> Back to Work
        </Link>
      </div>
    )
  }

  return (
    <div style={{ background: CREAM }}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: '85vh', minHeight: 500 }}>
        <motion.img
          src={project.images[0]}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.72, ease }}
          style={{ y: heroY, scale: 1.1 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(26,21,16,0.82) 0%, rgba(26,21,16,0.12) 55%, rgba(26,21,16,0.25) 100%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-12 pb-12 z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="text-xs tracking-[0.22em] uppercase mb-4"
            style={{ color: 'rgba(255,255,255,0.45)', fontFamily: sans }}
          >
            {project.category} · {project.year} · {project.location}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', color: '#ffffff', lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            {project.title}
          </motion.h1>
        </div>
      </div>

      {/* ── Meta + Description ────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
          {/* Sidebar */}
          <FadeUp>
            <div>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-xs tracking-wide uppercase mb-14 transition-colors duration-200"
                style={{ color: MUTED, fontFamily: sans }}
                onMouseEnter={e => (e.currentTarget.style.color = DARK)}
                onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
              >
                <ArrowLeft size={13} /> All Work
              </Link>
              <div className="flex flex-col gap-7">
                {[
                  { label: 'Client', value: project.client },
                  { label: 'Location', value: project.location },
                  { label: 'Year', value: String(project.year) },
                  { label: 'Category', value: project.category },
                ].map(({ label, value }) => (
                  <div key={label} style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1rem' }}>
                    <p className="text-xs tracking-[0.15em] uppercase mb-1.5" style={{ color: MUTED, fontFamily: sans }}>{label}</p>
                    <p style={{ fontFamily: sans, fontSize: '0.9375rem', color: DARK }}>{value}</p>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1rem' }}>
                  <p className="text-xs tracking-[0.15em] uppercase mb-3" style={{ color: MUTED, fontFamily: sans }}>Services</p>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map(s => (
                      <span
                        key={s}
                        className="text-xs px-3 py-1"
                        style={{ background: CREAM_ALT, color: DARK, fontFamily: sans, letterSpacing: '0.04em', border: `1px solid rgba(26,21,16,0.1)` }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Description */}
          <FadeUp delay={0.15}>
            <div>
              <p className="mb-7" style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: DARK, lineHeight: 1.4 }}>
                {project.summary}
              </p>
              {project.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-sm leading-relaxed mb-5" style={{ color: MUTED, fontFamily: sans }}>{para}</p>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>

      {/* ── Gallery ──────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {project.images.slice(1).map((src, i) => (
          <GalleryImage key={i} src={src} title={project.title} index={i} />
        ))}
      </div>

      {/* ── Tags ─────────────────────────────────────────────── */}
      <FadeUp>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-wrap gap-2" style={{ borderTop: `1px solid rgba(26,21,16,0.08)`, marginTop: '2rem' }}>
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-3 py-1 tracking-[0.08em] uppercase"
              style={{ border: `1px solid rgba(26,21,16,0.14)`, color: MUTED, fontFamily: sans }}
            >
              {tag}
            </span>
          ))}
        </div>
      </FadeUp>

      {/* ── Prev / Next ──────────────────────────────────────── */}
      <div style={{ borderTop: `1px solid rgba(26,21,16,0.08)`, background: CREAM_ALT }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2">
          {prev ? (
            <Link
              to={`/work/${prev.id}`}
              className="group py-10 pr-8 flex flex-col gap-2 transition-opacity duration-200 hover:opacity-60"
              style={{ borderRight: `1px solid rgba(26,21,16,0.08)` }}
            >
              <span className="inline-flex items-center gap-2 text-xs tracking-wide uppercase" style={{ color: MUTED, fontFamily: sans }}>
                <ArrowLeft size={12} /> Previous
              </span>
              <span style={{ fontFamily: serif, fontWeight: 300, fontSize: '1.1rem', color: DARK }}>{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              to={`/work/${next.id}`}
              className="group py-10 pl-8 flex flex-col gap-2 items-end text-right transition-opacity duration-200 hover:opacity-60"
            >
              <span className="inline-flex items-center gap-2 text-xs tracking-wide uppercase" style={{ color: MUTED, fontFamily: sans }}>
                Next <ArrowRight size={12} />
              </span>
              <span style={{ fontFamily: serif, fontWeight: 300, fontSize: '1.1rem', color: DARK }}>{next.title}</span>
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  )
}

function GalleryImage({ src, title, index }: { src: string; title: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden w-full"
      style={{ aspectRatio: '16/7', minHeight: 300 }}
      initial={useReducedMotion() ? { opacity: 1 } : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: useReducedMotion() ? 0.2 : 0.68, delay: index * 0.05, ease }}
    >
      <motion.img
        src={src}
        alt={`${title} — view ${index + 2}`}
        className="absolute inset-0 w-full h-full object-cover"
        initial={useReducedMotion() ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.26 }}
        transition={{ duration: useReducedMotion() ? 0.2 : 0.68, ease }}
        style={{ y: imgY, scale: 1.1 }}
      />
    </motion.div>
  )
}
