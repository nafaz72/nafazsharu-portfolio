import { useState, useRef } from 'react'
import { Instagram, Linkedin, X, Mail, MapPin, Clock } from 'lucide-react'
import { motion, useInView } from 'motion/react'

const serif = 'Fraunces, Georgia, serif'
const sans = 'Plus Jakarta Sans, system-ui, sans-serif'
const ease = [0.22, 1, 0.36, 1] as const

const CREAM = '#F5F0E8'
const CREAM_ALT = '#EBE5DA'
const DARK = '#1A1510'
const MUTED = '#8A7D6F'
const ACCENT = '#8B6B42'

interface FormState {
  name: string; email: string; company: string; projectType: string; budget: string; message: string
}

const projectTypes = ['Architectural Visualisation', 'Development Marketing', 'Brand Environments', 'Lighting Studies', 'Interactive / Animation', 'Complete Project Package', 'Other']
const budgetRanges = ['Under £2k', '£2k – £5k', '£5k – £15k', '£15k – £50k', '£50k+', 'TBD']

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay, ease }}>
      {children}
    </motion.div>
  )
}

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', company: '', projectType: '', budget: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormState>>({})

  const validate = () => {
    const errs: Partial<FormState> = {}
    if (!form.name.trim()) errs.name = 'Required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required'
    if (!form.message.trim()) errs.message = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (validate()) setSubmitted(true) }

  const inputBase: React.CSSProperties = {
    width: '100%', padding: '0.875rem 0', background: 'transparent', border: 'none',
    borderBottom: `1px solid rgba(26,21,16,0.2)`, outline: 'none',
    fontFamily: sans, fontSize: '0.9375rem', color: DARK,
  }
  const labelBase: React.CSSProperties = {
    display: 'block', fontFamily: sans, fontSize: '0.65rem',
    letterSpacing: '0.18em', textTransform: 'uppercase', color: MUTED, marginBottom: '0.375rem',
  }
  const focus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { e.target.style.borderBottomColor = ACCENT }
  const blur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, hasErr?: boolean) => { e.target.style.borderBottomColor = hasErr ? '#c0392b' : 'rgba(26,21,16,0.2)' }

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
          Get in Touch
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease }}
          style={{ fontFamily: serif, fontWeight: 200, fontSize: 'clamp(3rem, 8vw, 6rem)', color: DARK, lineHeight: 1.0, letterSpacing: '-0.01em' }}
        >
          Contact
        </motion.h1>
      </div>

      {/* ── Content ────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 lg:gap-24">
        {/* Info */}
        <FadeUp>
          <div>
            <p className="text-sm leading-relaxed mb-14" style={{ color: MUTED, fontFamily: sans }}>
              I take a limited number of new commissions each quarter. Whether you have a fully formed brief or just the beginning of an idea, get in touch — we'll take it from there.
            </p>
            <div className="flex flex-col gap-8">
              {[
                {
                  Icon: Mail, label: 'Email',
                  content: (
                    <a href="mailto:nafazsharu@gmail.com" className="text-sm transition-colors duration-200" style={{ color: DARK, fontFamily: sans }}
                      onMouseEnter={e => (e.currentTarget.style.color = ACCENT)}
                      onMouseLeave={e => (e.currentTarget.style.color = DARK)}>
                      nafazsharu@gmail.com
                    </a>
                  ),
                },
                {
                  Icon: MapPin, label: 'Location',
                  content: (
                    <div>
                      <p className="text-sm" style={{ color: DARK, fontFamily: sans }}>London, United Kingdom</p>
                      <p className="text-xs mt-0.5" style={{ color: MUTED, fontFamily: sans }}>Available for projects worldwide</p>
                    </div>
                  ),
                },
                {
                  Icon: Clock, label: 'Response',
                  content: <p className="text-sm" style={{ color: DARK, fontFamily: sans }}>Within 48 hours</p>,
                },
              ].map(({ Icon, label, content }) => (
                <div key={label} style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1.25rem' }}>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Icon size={13} style={{ color: ACCENT }} />
                    <p className="text-xs tracking-[0.12em] uppercase" style={{ color: MUTED, fontFamily: sans }}>{label}</p>
                  </div>
                  {content}
                </div>
              ))}
              <div style={{ borderTop: `1px solid rgba(26,21,16,0.1)`, paddingTop: '1.25rem' }}>
                <p className="text-xs tracking-[0.12em] uppercase mb-4" style={{ color: MUTED, fontFamily: sans }}>Follow</p>
                <div className="flex gap-5">
                  {[
                    { href: 'https://www.instagram.com/nafazsharu', Icon: Instagram, label: 'Instagram' },
                    { href: 'https://www.linkedin.com/', Icon: Linkedin, label: 'LinkedIn' },
                    { href: 'https://x.com/nf_theartist', Icon: X, label: 'X' },
                  ].map(({ href, Icon: SocIcon, label }) => (
                    <a key={label} href={href} aria-label={label} className="transition-colors duration-200"
                      style={{ color: 'rgba(26,21,16,0.3)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = DARK)}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(26,21,16,0.3)')}>
                      <SocIcon size={17} strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.1}>
          {submitted ? (
            <div className="flex flex-col justify-center py-20">
              <p className="mb-5" style={{ fontFamily: serif, fontWeight: 200, fontSize: '2.5rem', color: DARK, lineHeight: 1.2 }}>
                Thank you,<br />{form.name.split(' ')[0]}.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: MUTED, fontFamily: sans }}>
                Your message has been received. I'll be in touch within 48 hours to discuss your project further.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 mb-8">
                <div>
                  <label style={labelBase}>Full Name *</label>
                  <input type="text" value={form.name} onChange={handleChange('name')} placeholder="Jane Smith"
                    style={{ ...inputBase, borderBottomColor: errors.name ? '#c0392b' : 'rgba(26,21,16,0.2)' }}
                    onFocus={focus} onBlur={e => blur(e, !!errors.name)} />
                  {errors.name && <p className="text-xs mt-1" style={{ color: '#c0392b', fontFamily: sans }}>{errors.name}</p>}
                </div>
                <div>
                  <label style={labelBase}>Email *</label>
                  <input type="email" value={form.email} onChange={handleChange('email')} placeholder="jane@studio.com"
                    style={{ ...inputBase, borderBottomColor: errors.email ? '#c0392b' : 'rgba(26,21,16,0.2)' }}
                    onFocus={focus} onBlur={e => blur(e, !!errors.email)} />
                  {errors.email && <p className="text-xs mt-1" style={{ color: '#c0392b', fontFamily: sans }}>{errors.email}</p>}
                </div>
                <div>
                  <label style={labelBase}>Company / Studio</label>
                  <input type="text" value={form.company} onChange={handleChange('company')} placeholder="Foster + Partners"
                    style={inputBase} onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={labelBase}>Project Type</label>
                  <select value={form.projectType} onChange={handleChange('projectType')}
                    style={{ ...inputBase, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none' }}
                    onFocus={focus} onBlur={blur}>
                    <option value="" style={{ background: CREAM }}>Select…</option>
                    {projectTypes.map(t => <option key={t} value={t} style={{ background: CREAM }}>{t}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label style={labelBase}>Approximate Budget</label>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {budgetRanges.map(range => (
                      <button key={range} type="button" onClick={() => setForm(prev => ({ ...prev, budget: range }))}
                        className="px-3 py-1.5 text-xs tracking-wide transition-all duration-150"
                        style={{
                          fontFamily: sans, border: '1px solid',
                          borderColor: form.budget === range ? DARK : 'rgba(26,21,16,0.18)',
                          background: form.budget === range ? DARK : 'transparent',
                          color: form.budget === range ? CREAM : MUTED,
                        }}>
                        {range}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mb-10">
                <label style={labelBase}>Tell me about your project *</label>
                <textarea value={form.message} onChange={handleChange('message')} rows={5}
                  placeholder="Describe the project, timeline, and any specific requirements…"
                  style={{ ...inputBase, resize: 'none', paddingTop: '0.75rem', borderBottomColor: errors.message ? '#c0392b' : 'rgba(26,21,16,0.2)' }}
                  onFocus={focus} onBlur={e => blur(e, !!errors.message)} />
                {errors.message && <p className="text-xs mt-1" style={{ color: '#c0392b', fontFamily: sans }}>{errors.message}</p>}
              </div>
              <motion.button
                type="submit"
                className="px-8 py-4 text-xs tracking-[0.2em] uppercase transition-all duration-300"
                style={{ background: DARK, color: CREAM, fontFamily: sans, border: 'none', cursor: 'pointer' }}
                whileHover={{ backgroundColor: ACCENT }}
                transition={{ duration: 0.2 }}
              >
                Send Message
              </motion.button>
            </form>
          )}
        </FadeUp>
      </div>
    </div>
  )
}
