import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Camera, Building2, Layers, Sparkles, Monitor, Package } from 'lucide-react'
import { motion, useInView } from 'motion/react'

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

const services = [
  {
    Icon: Building2,
    title: 'Architectural Visualisation',
    summary: 'Pre-construction renders for residential and commercial architecture at any scale.',
    deliverables: ['Exterior hero renders (dawn, day, dusk, night)', 'Interior renders across all key spaces', 'Aerial and contextual views', 'Material and finish studies', 'Print-ready TIFF + web-ready JPEG delivery'],
    suited: 'Architects, developers, planning consultants',
  },
  {
    Icon: Layers,
    title: 'Development Marketing',
    summary: 'Full visualization suites built for every marketing channel — from hoardings to digital.',
    deliverables: ['Billboard and outdoor advertising formats', 'Press and editorial imagery', 'Digital and social media assets', 'Show suite CGI packages', 'Sales brochure imagery'],
    suited: 'Property developers, marketing agencies',
  },
  {
    Icon: Sparkles,
    title: 'Brand Environments',
    summary: 'Spatial concept renders for brands building or pitching a physical presence.',
    deliverables: ['Retail concept environments', 'Brand experience spaces', 'Hospitality and F&B concepts', 'Investor and pitch deck imagery', 'Campaign photography replacement'],
    suited: 'Brand studios, creative directors, investors',
  },
  {
    Icon: Camera,
    title: 'Lighting & Atmosphere Studies',
    summary: 'Dedicated sequences exploring a space across time and weather conditions.',
    deliverables: ['Full-day lighting progressions', 'Golden hour and blue hour renders', 'Seasonal lighting variations', 'Overcast vs. direct sun comparisons', 'Artificial lighting scenarios'],
    suited: 'Interior designers, lighting designers, architects',
  },
  {
    Icon: Monitor,
    title: 'Interactive & Animation',
    summary: 'Walkthrough animations and interactive 3D tours for presentations and marketing.',
    deliverables: ['Walkthrough animation sequences', 'Fly-through aerial animations', 'Still-image animation (Ken Burns)', 'Real-time 3D orbit exports', 'Social-ready looping content'],
    suited: 'Developers, sales teams, agencies',
  },
  {
    Icon: Package,
    title: 'Complete Project Packages',
    summary: 'End-to-end packages covering a project from planning imagery to completion.',
    deliverables: ['Planning application renders', 'Pre-sales marketing suite', 'Show suite CGI', 'Press and editorial', 'Completion photography art direction'],
    suited: 'Developers seeking a single visual partner',
  },
]

const process = [
  { n: '01', title: 'Brief & Discovery', body: 'We start with a detailed brief — project, audience, channels, story. I ask a lot of questions. The answers shape everything.' },
  { n: '02', title: 'Modelling & Layout', body: 'I build or adapt the 3D model, establish camera angles, and share grey-box renders for approval before any lighting begins.' },
  { n: '03', title: 'Lighting & Materials', body: 'Lighting is established first, then materials are layered in. I share work-in-progress renders for feedback at each step.' },
  { n: '04', title: 'Render & Delivery', body: 'Final renders at full resolution. Post-production to match the agreed tonal quality. Files delivered in all required formats.' },
]

export function Services() {
  return (
    <div style={{ background: CREAM, paddingTop: '80px' }}>
      {/* ── Header ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-16" style={{ borderBottom: `1px solid rgba(26,21,16,0.08)` }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="text-xs tracking-[0.25em] uppercase mb-5"
          style={{ color: MUTED, fontFamily: sans }}
        >
          What's on offer
        </motion.p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(3rem, 8vw, 6rem)', color: DARK, lineHeight: 1.0, letterSpacing: '-0.01em' }}
          >
            Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: MUTED, fontFamily: sans }}
          >
            Every engagement is bespoke. The types below describe the nature of the work, not a fixed menu.
          </motion.p>
        </div>
      </div>

      {/* ── Services grid ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {services.map(({ Icon, title, summary, deliverables, suited }, i) => (
            <FadeUp key={title} delay={i * 0.06}>
              <div style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1.75rem' }}>
                <div className="flex items-start gap-4 mb-4">
                  <Icon size={17} strokeWidth={1.5} style={{ color: ACCENT, marginTop: '0.2rem', flexShrink: 0 }} />
                  <h2 style={{ fontFamily: serif, fontWeight: 300, fontSize: '1.2rem', color: DARK }}>{title}</h2>
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: MUTED, fontFamily: sans }}>{summary}</p>
                <div className="mb-4">
                  <p className="text-xs tracking-[0.12em] uppercase mb-3" style={{ color: MUTED, fontFamily: sans }}>Deliverables</p>
                  <ul className="flex flex-col gap-2">
                    {deliverables.map(d => (
                      <li key={d} className="text-sm flex items-start gap-2.5" style={{ color: DARK, fontFamily: sans }}>
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full" style={{ background: ACCENT }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <p
                  className="text-xs mt-5 pt-4"
                  style={{ color: 'rgba(26,21,16,0.35)', fontFamily: sans, borderTop: `1px solid rgba(26,21,16,0.07)`, letterSpacing: '0.04em' }}
                >
                  <span style={{ color: 'rgba(26,21,16,0.2)' }}>Suited for — </span>{suited}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* ── Process — cream alt ─────────────────────────────── */}
      <div className="py-24" style={{ borderTop: `1px solid rgba(26,21,16,0.08)`, background: CREAM_ALT }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <FadeUp>
            <p className="text-xs tracking-[0.22em] uppercase mb-14" style={{ color: MUTED, fontFamily: sans }}>How It Works</p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {process.map(({ n, title, body }, i) => (
              <FadeUp key={n} delay={i * 0.08}>
                <div style={{ borderTop: `2px solid rgba(26,21,16,0.15)`, paddingTop: '1.5rem' }}>
                  <p className="text-xs tracking-[0.18em] mb-5" style={{ color: MUTED, fontFamily: sans }}>{n}</p>
                  <h3 className="mb-4" style={{ fontFamily: serif, fontWeight: 400, fontSize: '1.1rem', color: DARK }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: MUTED, fontFamily: sans }}>{body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pricing ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <FadeUp>
            <div>
              <p className="text-xs tracking-[0.22em] uppercase mb-6" style={{ color: MUTED, fontFamily: sans }}>Pricing</p>
              <p className="mb-6 leading-relaxed" style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: DARK }}>
                Project-based pricing, agreed before any work begins.
              </p>
              <p className="text-sm leading-relaxed mb-4" style={{ color: MUTED, fontFamily: sans }}>
                I don't operate on day rates or hourly billing. Every project is scoped, quoted, and agreed as a fixed fee — so there are no surprises for either of us.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: MUTED, fontFamily: sans }}>
                Typical single-image commissions start from £850. Full marketing suites are scoped individually. Ongoing retainer arrangements available for studios requiring regular output.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="p-10" style={{ background: CREAM_ALT, border: `1px solid rgba(26,21,16,0.1)` }}>
              <p className="text-xs tracking-[0.15em] uppercase mb-7" style={{ color: MUTED, fontFamily: sans }}>What's included in every project</p>
              {[
                'Dedicated project brief session',
                'Grey-box review before texturing',
                'Two rounds of revisions included',
                'Full-resolution file delivery',
                'Post-production and colour grading',
                'Print and digital format exports',
                'Source file retention for 12 months',
              ].map(item => (
                <div key={item} className="flex items-center gap-3 py-3" style={{ borderBottom: `1px solid rgba(26,21,16,0.07)` }}>
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
                  <p className="text-sm" style={{ color: DARK, fontFamily: sans }}>{item}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <div style={{ borderTop: `1px solid rgba(26,21,16,0.08)`, background: CREAM_ALT }}>
        <FadeUp>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 style={{ fontFamily: serif, fontWeight: 200, fontSize: '2rem', color: DARK }}>Have a project in mind?</h2>
              <p className="mt-2 text-sm" style={{ color: MUTED, fontFamily: sans }}>Tell me about it — I'll come back within 48 hours.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.16em] uppercase transition-all duration-300 shrink-0 group"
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
  )
}
