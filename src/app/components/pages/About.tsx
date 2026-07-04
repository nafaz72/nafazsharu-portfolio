import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform, useInView } from 'motion/react'
import nafazSharuImage from '../../../assets/nafazsharu-fix.jpg'

const U = 'https://images.unsplash.com/photo'
const serif = 'Fraunces, Georgia, serif'
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const ease = [0.22, 1, 0.36, 1] as const

const CREAM = '#F5F0E8'
const CREAM_ALT = '#EBE5DA'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'
const ACCENT = '#8B6B42'

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay, ease }}>
      {children}
    </motion.div>
  )
}

const timeline = [
  { year: '2016', event: 'Graduated with First Class Honours in 3D Design & Visualisation, Loughborough University' },
  { year: '2017', event: 'Junior artist at Uniform Studio, Liverpool — first exposure to high-end residential and commercial briefs' },
  { year: '2019', event: 'Lead visualiser at Squint/Opera, London — producing campaign imagery for global real estate developers' },
  { year: '2021', event: 'Founded independent practice — first solo commissions for private residential clients in Switzerland and UAE' },
  { year: '2023', event: 'Expanded into brand environments — commissioned for spatial concept work for international fashion and hospitality brands' },
  { year: '2024', event: '120+ projects delivered. Working with architects, developers and brands across three continents' },
]

const awards = [
  { org: 'Architizer A+ Awards', detail: 'Shortlisted — Visualisation Category, 2023' },
  { org: 'RIBA Journal', detail: 'Featured — "The New Wave of Architectural Visualisation," 2022' },
  { org: 'Frame Magazine', detail: 'Featured — "Spatial Storytelling," 2021' },
]

export function About() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  return (
    <div style={{ background: CREAM }}>
      {/* ── Hero ──────────────────────────────────────────── */}
      <div ref={heroRef} className="relative overflow-hidden" style={{ height: '70vh', minHeight: 440 }}>
        <motion.img
          src={`${U}-1758915753451-b478b4e6f920?w=1920&h=900&fit=crop&auto=format`}
          alt="Studio environment"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y: heroY, scale: 1.1 }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,21,16,0.82) 0%, rgba(26,21,16,0.15) 55%, transparent 100%)' }} />
        <div className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-6 lg:px-12 pb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{ color: 'rgba(255,255,255,0.4)', fontFamily: sans }}
          >
            About
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(3rem, 8vw, 6rem)', color: '#ffffff', lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            Nafaz Sharu
          </motion.h1>
        </div>
      </div>

      {/* ── Intro ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16 lg:gap-20">
        <FadeUp>
          <div>
            <p className="mb-8" style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: DARK, lineHeight: 1.35 }}>
              I make spaces that don't exist yet feel utterly real.
            </p>
            {[
              `I'm a London-based environment artist with eight years of experience producing photorealistic 3D visuals for architects, property developers, and brands. My work spans residential retreats in the Swiss Alps and commercial towers in Singapore, boutique hotel concepts and fashion retail environments.`,
              `Before founding my independent practice in 2021, I spent four years at Squint/Opera, one of London's leading visualisation studios. That experience instilled a production standard I've never since been willing to compromise on: renders that hold up at billboard scale, that read with the weight and texture of photography.`,
              `I work closely and slowly with a small number of clients at a time. I'm not interested in volume. I'm interested in building images that change how people think about a project — and in some cases, whether that project gets built at all.`,
            ].map((para, i) => (
              <p key={i} className="text-sm leading-relaxed mb-5" style={{ color: MUTED, fontFamily: sans }}>{para}</p>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="flex flex-col gap-8">
            <div
              className="overflow-hidden border"
              style={{ aspectRatio: '3/4', background: CREAM_ALT, borderColor: 'rgba(26,21,16,0.12)', boxShadow: '0 24px 60px rgba(26,21,16,0.08)' }}
            >
              <img
                src={nafazSharuImage}
                alt="Nafaz Sharu"
                className="w-full h-full object-cover object-center"
                style={{ transform: 'scale(1.02)' }}
              />
            </div>
            <div style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1.5rem' }}>
              <p className="text-xs tracking-[0.15em] uppercase mb-1.5" style={{ color: MUTED, fontFamily: sans }}>Based in</p>
              <p style={{ fontFamily: serif, fontWeight: 300, fontSize: '1.125rem', color: DARK }}>London, UK</p>
              <p className="text-xs mt-0.5" style={{ color: MUTED, fontFamily: sans }}>Available worldwide</p>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* ── Timeline — warm dark contrast ─────────────────── */}
      <div className="w-full py-24" style={{ background: DARK, borderTop: `1px solid rgba(26,21,16,0.06)` }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeUp>
            <p className="text-xs tracking-[0.22em] uppercase mb-14" style={{ color: MUTED, fontFamily: sans }}>Timeline</p>
          </FadeUp>
          {timeline.map(({ year, event }, i) => (
            <FadeUp key={year} delay={i * 0.05}>
              <div className="grid grid-cols-[4.5rem_1fr] gap-8 py-6" style={{ borderBottom: `1px solid rgba(245,240,232,0.06)` }}>
                <p style={{ fontFamily: serif, fontWeight: 300, fontSize: '1rem', color: MUTED }}>{year}</p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,232,0.5)', fontFamily: sans }}>{event}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* ── Recognition ───────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <FadeUp>
          <p className="text-xs tracking-[0.22em] uppercase mb-12" style={{ color: MUTED, fontFamily: sans }}>Recognition</p>
        </FadeUp>
        {awards.map(({ org, detail }, i) => (
          <FadeUp key={org} delay={i * 0.08}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6" style={{ borderBottom: `1px solid rgba(26,21,16,0.08)` }}>
              <p style={{ fontFamily: serif, fontWeight: 300, fontSize: '1rem', color: DARK }}>{org}</p>
              <p className="text-sm" style={{ color: MUTED, fontFamily: sans }}>{detail}</p>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* ── CTA ───────────────────────────────────────────── */}
      <div className="py-20" style={{ background: CREAM_ALT, borderTop: `1px solid rgba(26,21,16,0.08)` }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <FadeUp>
            <div>
              <h2 className="mb-2" style={{ fontFamily: serif, fontWeight: 200, fontSize: '2.25rem', color: DARK }}>Ready to start?</h2>
              <p className="text-sm" style={{ color: MUTED, fontFamily: sans }}>I take a limited number of new commissions each quarter.</p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="flex items-center gap-8">
              <Link
                to="/work"
                className="text-sm tracking-wide transition-colors duration-200"
                style={{ color: MUTED, fontFamily: sans }}
                onMouseEnter={e => (e.currentTarget.style.color = DARK)}
                onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
              >
                View Work
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 text-xs tracking-[0.16em] uppercase transition-all duration-300 group"
                style={{ background: DARK, color: CREAM, fontFamily: sans }}
                onMouseEnter={e => (e.currentTarget.style.background = ACCENT)}
                onMouseLeave={e => (e.currentTarget.style.background = DARK)}
              >
                Get in Touch <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  )
}
