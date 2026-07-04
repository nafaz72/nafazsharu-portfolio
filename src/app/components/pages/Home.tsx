import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform, useInView, useReducedMotion } from 'motion/react'
import nafazSharuImage from '../../../assets/nafazsharu-fix.jpg'
import { projects } from '../data/projects'

const U = 'https://images.unsplash.com/photo'
const serif = 'Cormorant Garamond, Georgia, serif'
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const ease = [0.22, 1, 0.36, 1] as const

// Warm-neutral palette
const CREAM = '#F5F0E8'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'
const ACCENT = '#8B6B42'

function FadeUp({
  children,
  delay = 0,
  className = '',
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0.2 : 0.72

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration, delay: reduceMotion ? 0 : delay + 0.06, ease }}
    >
      {children}
    </motion.div>
  )
}

function ProjectPanel({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const isEven = index % 2 === 0
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      className="w-full grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] lg:grid-cols-[1.3fr_0.7fr] relative"
      style={{ minHeight: '82vh' }}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}
        style={{ minHeight: 460 }}
      >
        <motion.img
          src={project.coverImage.replace('w=1200', 'w=1400')}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.7, ease, delay: 0.08 }}
          style={{ y: imgY, scale: 1.12 }}
        />
      </div>

      {/* Text panel — warm dark for visual contrast */}
      <Link
        to={`/work/${project.id}`}
        className={`group relative flex flex-col justify-center px-8 sm:px-10 lg:px-12 py-16 lg:py-24 ${isEven ? 'md:order-2' : 'md:order-1'}`}
        style={{ background: DARK }}
      >
        <FadeUp delay={0.1}>
          <p className="text-xs tracking-[0.22em] uppercase mb-6" style={{ color: MUTED, fontFamily: sans, maxWidth: '30rem' }}>
            {project.category} · {project.year} · {project.location}
          </p>
          <h2
            className="mb-6"
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2rem, 4vw, 3rem)', color: CREAM, lineHeight: 1.1 }}
          >
            {project.title}
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: 'rgba(245,240,232,0.45)', fontFamily: sans, maxWidth: '24rem' }}>
            {project.summary}
          </p>
          <span
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 w-fit pb-1"
            style={{ color: CREAM, fontFamily: sans, borderBottom: `1px solid rgba(245,240,232,0.25)` }}
          >
            View Project <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </FadeUp>
      </Link>
    </motion.div>
  )
}

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '22%'])
  const heroOpacity = useTransform(heroProgress, [0, 0.75], [1, 0])
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.06])
  const reduceMotion = useReducedMotion()

  return (
    <div style={{ background: CREAM }}>

      {/* ──── Hero ──────────────────────────────────────────── */}
      <section ref={heroRef} className="relative overflow-hidden" style={{ height: '100svh', minHeight: 600 }}>
        <motion.div className="absolute inset-0" style={{ y: heroImgY, scale: heroScale }}>
          <img
            src={`${U}-1663811396649-b042463b8900?w=2400&h=1350&fit=crop&auto=format`}
            alt="Photorealistic interior — alpine retreat by Nafaz Sharu"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(13,11,9,0.25) 0%, rgba(13,11,9,0.05) 35%, rgba(13,11,9,0.7) 100%)' }}
        />
        <motion.div className="absolute inset-0 flex flex-col justify-end" style={{ opacity: heroOpacity }}>
          <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pb-20">
            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.68, delay: reduceMotion ? 0 : 0.16, ease }}
              className="tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: sans, fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}
            >
              Environment Artist
            </motion.p>
            <motion.h1
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.74, delay: reduceMotion ? 0 : 0.24, ease }}
              style={{ fontFamily: serif, fontWeight: 600, fontSize: 'clamp(4rem, 12vw, 10rem)', lineHeight: 0.92, color: '#ffffff', letterSpacing: '-0.03em', marginBottom: '2rem' }}
            >
              Nafaz<br />Sharu
            </motion.h1>
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.7, delay: reduceMotion ? 0 : 0.38, ease }}
              className="flex flex-col sm:flex-row items-start sm:items-end gap-6"
            >
              <p className="max-w-xs text-sm leading-relaxed" style={{ fontFamily: sans, color: 'rgba(255,255,255,0.6)' }}>
                Photorealistic 3D environments for architects, developers, and brands.
              </p>
              <Link
                to="/work"
                className="shrink-0 inline-flex items-center gap-3 px-7 py-3.5 text-xs tracking-[0.18em] uppercase transition-all duration-300 group"
                style={{ background: '#ffffff', color: DARK, fontFamily: sans }}
                onMouseEnter={e => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = '#ffffff' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = DARK }}
              >
                View Work <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          style={{ opacity: heroOpacity } as React.CSSProperties}
        >
          <motion.div
            className="w-px bg-white/30"
            animate={{ height: [20, 40, 20] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* ──── Statement — cream ──────────────────────────────── */}
      <section className="py-28 lg:py-40" style={{ background: CREAM }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <FadeUp>
            <p className="text-xs tracking-[0.25em] uppercase mb-10" style={{ fontFamily: sans, color: MUTED }}>
              01 — The Standard
            </p>
            <p style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)', color: DARK, lineHeight: 1.3 }}>
              Every render is crafted to the standard of{' '}
              <em style={{ fontStyle: 'italic', color: ACCENT }}>fine art photography</em>.
              Not computer graphics. Not visualisation. Photography — that happens to show
              spaces that haven't been built yet.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ──── Hero project — full bleed ─────────────────────── */}
      <FullBleedProject />

      {/* ──── Split panels — projects 2 & 3 ─────────────────── */}
      {projects.slice(1, 3).map((project, i) => (
        <ProjectPanel key={project.id} project={project} index={i} />
      ))}

      {/* ──── Three-up grid ──────────────────────────────────── */}
      <ThreeGrid />

      {/* ──── Stats strip ───────────────────────────────────── */}
      <StatsStrip />

      {/* ──── Approach ──────────────────────────────────────── */}
      <Approach />

      {/* ──── CTA ───────────────────────────────────────────── */}
      <CTABanner />
    </div>
  )
}

function FullBleedProject() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const reduceMotion = useReducedMotion()

  return (
    <div ref={ref} className="relative">
      <Link to={`/work/${projects[0].id}`} className="group block relative overflow-hidden" style={{ height: '92vh', minHeight: 620 }}>
        <motion.img
          src={`${U}-1663811396649-b042463b8900?w=2400&h=1400&fit=crop&auto=format`}
          alt={projects[0].title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.7, ease, delay: 0.06 }}
          style={{ y: imgY }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(26,21,16,0.75) 0%, rgba(26,21,16,0.1) 50%, transparent 100%)' }}
        />
        <div className="absolute top-12 left-8 lg:left-12">
          <p className="text-xs tracking-[0.22em] uppercase" style={{ fontFamily: sans, color: 'rgba(255,255,255,0.5)' }}>
            02 — Featured
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-6 sm:px-8 lg:px-10 pb-10 lg:pb-14">
          <div style={{ maxWidth: '36rem' }}>
            <p className="text-xs tracking-[0.14em] uppercase mb-2" style={{ fontFamily: sans, color: 'rgba(255,255,255,0.45)' }}>
              {projects[0].category} · {projects[0].year}
            </p>
            <h2 style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#ffffff', lineHeight: 1.05 }}>
              {projects[0].title}
            </h2>
          </div>
          <span
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase transition-all duration-300 pb-1 shrink-0 mb-1"
            style={{ color: '#ffffff', fontFamily: sans, borderBottom: '1px solid rgba(255,255,255,0.35)' }}
          >
            View <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </div>
  )
}

function ThreeGrid() {
  const reduceMotion = useReducedMotion()

  return (
    <section>
      <div className="flex flex-col md:flex-row" style={{ minHeight: '74vh' }}>
        {projects.slice(3, 6).map(project => (
          <Link key={project.id} to={`/work/${project.id}`} className="group relative overflow-hidden flex-1" style={{ minHeight: 380 }}>
            <motion.img
              src={project.coverImage}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.68, ease, delay: 0.05 }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(26,21,16,0.8) 0%, rgba(26,21,16,0.05) 60%, transparent 100%)' }}
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(26,21,16,0.2)' }} />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 lg:pb-10">
              <p
                className="text-xs tracking-[0.12em] uppercase mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                style={{ fontFamily: sans, color: 'rgba(255,255,255,0.45)' }}
              >
                {project.category}
              </p>
              <h3
                className="translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
                style={{ fontFamily: serif, fontWeight: 400, fontSize: '1.125rem', color: '#ffffff' }}
              >
                {project.title}
              </h3>
            </div>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowRight size={18} style={{ color: '#ffffff' }} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function StatsStrip() {
  const stats = [
    { num: '120+', label: 'Projects Delivered' },
    { num: '8 yrs', label: 'Experience' },
    { num: '40+', label: 'Studios Served' },
    { num: '3', label: 'Continents' },
  ]
  return (
    <section className="py-20 lg:py-24" style={{ background: '#EBE5DA' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {stats.map(({ num, label }) => (
              <div key={label} style={{ borderTop: `2px solid rgba(26,21,16,0.12)`, paddingTop: '1.5rem' }}>
                <p style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: DARK, lineHeight: 1, marginBottom: '0.5rem' }}>
                  {num}
                </p>
                <p style={{ fontFamily: sans, fontSize: '0.75rem', color: MUTED, letterSpacing: '0.06em' }}>{label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function Approach() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const reduceMotion = useReducedMotion()

  return (
    <section ref={ref} className="relative w-full grid grid-cols-1 lg:grid-cols-2" style={{ minHeight: '80vh', background: DARK }}>
      <div className="flex flex-col justify-center px-8 lg:px-16 py-20 lg:py-24 order-2 lg:order-1">
        <FadeUp>
          <p className="text-xs tracking-[0.22em] uppercase mb-8" style={{ fontFamily: sans, color: MUTED }}>
            03 — Approach
          </p>
          <h2 className="mb-8" style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2rem, 4vw, 3rem)', color: CREAM, lineHeight: 1.2 }}>
            Every pixel<br />earns its place.
          </h2>
          <p className="text-sm leading-relaxed mb-5 max-w-sm" style={{ fontFamily: sans, color: 'rgba(245,240,232,0.45)' }}>
            I work at the intersection of technical precision and visual artistry. Each project begins with a deep understanding of the architecture, the material palette, and the story the client wants to tell.
          </p>
          <p className="text-sm leading-relaxed mb-12 max-w-sm" style={{ fontFamily: sans, color: 'rgba(245,240,232,0.45)' }}>
            The result is renders that don't just represent a building — they evoke the experience of being inside it.
          </p>
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase w-fit pb-1 transition-colors duration-200"
            style={{ color: CREAM, fontFamily: sans, borderBottom: '1px solid rgba(245,240,232,0.2)' }}
            onMouseEnter={e => (e.currentTarget.style.borderBottomColor = ACCENT)}
            onMouseLeave={e => (e.currentTarget.style.borderBottomColor = 'rgba(245,240,232,0.2)')}
          >
            About Nafaz <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </FadeUp>
      </div>
      <div className="relative overflow-hidden order-1 lg:order-2" style={{ minHeight: 400, borderLeft: '1px solid rgba(245,240,232,0.12)' }}>
        <motion.img
          src={nafazSharuImage}
          alt="Nafaz Sharu"
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.24 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.68, ease, delay: 0.05 }}
          style={{ y: imgY, scale: 1.08 }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(26,21,16,0.12) 0%, rgba(26,21,16,0) 100%)' }} />
      </div>
    </section>
  )
}

function CTABanner() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const reduceMotion = useReducedMotion()

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: '80vh', minHeight: 500 }}>
      <motion.img
        src={`${U}-1757924461488-ef9ad0670978?w=1920&h=700&fit=crop&auto=format`}
        alt="Architectural interior — CTA"
        className="absolute inset-0 w-full h-full object-cover"
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.24 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.68, ease, delay: 0.05 }}
        style={{ y: imgY, scale: 1.12 }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(26,21,16,0.65)' }} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <FadeUp>
          <p className="text-xs tracking-[0.28em] uppercase mb-8" style={{ fontFamily: sans, color: 'rgba(255,255,255,0.4)' }}>
            04 — Next Step
          </p>
          <h2
            className="mb-10"
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', color: '#ffffff', lineHeight: 1.1 }}
          >
            Let's Build Something<br />Extraordinary
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300 group"
            style={{ border: '1px solid rgba(255,255,255,0.4)', color: '#ffffff', fontFamily: sans }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = DARK; e.currentTarget.style.borderColor = '#ffffff' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)' }}
          >
            Start a Conversation <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </FadeUp>
      </div>
    </section>
  )
}
