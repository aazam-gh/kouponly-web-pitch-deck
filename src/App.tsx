import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  founders,
  marketStats,
  problemStatements,
  projectionYears,
  verificationSteps,
  type Founder,
} from './content'

// The original investor presentation remains available on /investors while the public
// route is a student-first product page.
/* eslint-disable @typescript-eslint/no-unused-vars */

const totalSections = 10
const TURNSTILE_SITE_KEY = '0x4AAAAAAFSnYhXbadK8llya'
declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          callback: (token: string) => void
          'expired-callback': () => void
          'error-callback': (errorCode?: string) => void
        },
      ) => string
      remove: (widgetId: string) => void
      reset: (widgetId: string) => void
    }
  }
}

type SectionTone = 'wine' | 'ink' | 'lime' | 'paper'

type InvestorSectionProps = {
  number: number
  label: string
  tone?: SectionTone
  className?: string
  hideLabel?: boolean
  children: ReactNode
}

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`brand${dark ? ' brand--dark' : ''}`}>
      koup<span>o</span>nly
    </span>
  )
}

function CouponSeam() {
  return <div className="coupon-seam" aria-hidden="true" />
}

function SectionHeader({ number, label }: { number: number; label: string }) {
  return (
    <div className="section-header" id={`section-${number}-label`}>
      <span>
        {String(number).padStart(2, '0')} / {totalSections}
      </span>
      <strong>{label}</strong>
    </div>
  )
}

function InvestorSection({
  number,
  label,
  tone = 'wine',
  className = '',
  children,
}: InvestorSectionProps) {
  return (
    <section
      id={`slide-${number}`}
      className={`investor-section investor-section--${tone} ${className}`}
      aria-labelledby={`section-${number}-label`}
    >
      <CouponSeam />
      <div className="section-shell">
        <SectionHeader number={number} label={label} />
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}

const investorNavigation = [
  { label: 'Overview', target: 'slide-1' },
  { label: 'Problem', target: 'slide-2' },
  { label: 'Solution', target: 'slide-3' },
  { label: 'Market', target: 'slide-4' },
  { label: 'Contact', target: 'slide-10' },
]

function SiteHeader({
  activeSection,
  items = investorNavigation,
}: {
  activeSection: string
  items?: Array<{ label: string; target: string; href?: string }>
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={`site-header${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="site-header__inner">
        <a className="site-logo" href="#slide-1" aria-label="Kouponly home">
          <Brand />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className="site-nav" id="site-navigation" aria-label="Investor overview">
          {items.map((item) => {
            const href = item.href ?? `#${item.target}`
            return (
              <a
                key={href}
                href={href}
                aria-current={
                  item.target && activeSection === item.target ? 'location' : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
        <a className="header-cta" href="#slide-10">
          Connect
        </a>
      </div>
    </header>
  )
}

function ProductScreenshot({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return <img className={`product-screenshot ${className}`} src={src} alt={alt} />
}

function ProofBadge({ children }: { children: ReactNode }) {
  return (
    <span className="proof-badge">
      <span aria-hidden="true">✓</span>
      {children}
    </span>
  )
}

function Intro() {
  return (
    <InvestorSection number={1} label="Investor overview" className="hero-section">
      <div className="hero-copy">
        <ProofBadge>Created for Students</ProofBadge>
        <h1>The Student Ecosystem.</h1>
        <p>Save. Earn. Learn. Experience it all.</p>
        <div className="hero-actions">
          <a className="button button--lime" href="#slide-8">
            The opportunity
          </a>
          <a className="button button--ghost" href="#slide-10">
            The founders
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="product-stage" aria-hidden="true" />
        <ProductScreenshot
          src="/deck-assets/supplied/discovery-transparent.webp"
          alt="Kouponly product interface displaying local student offers"
          className="hero-device"
        />
      </div>
    </InvestorSection>
  )
}

function Problem() {
  return (
    <InvestorSection number={2} label="Problem" tone="lime" className="problem-section">
      <div className="section-intro">
        <p className="kicker">The disconnect</p>
        <h2>Students look for value. Markets look for exposure</h2>
      </div>
      <ul className="problem-list">
        {problemStatements.map((statement, index) => (
          <li key={statement}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <p>{statement}</p>
          </li>
        ))}
      </ul>
    </InvestorSection>
  )
}

function Solution() {
  return (
    <InvestorSection
      number={3}
      label="Solution"
      tone="paper"
      className="solution-section"
    >
      <div className="section-intro">
        <p className="kicker">Meet Kouponly</p>
        <h2>Student Life. Reimagined.</h2>
        <p className="lede">
          One platform that brings savings, opportunities, experiences, skills, and
          rewards together.
        </p>
        <div className="proof-row" aria-label="Kouponly value proposition">
          <ProofBadge>Real Students</ProofBadge>
          <ProofBadge>Real Value</ProofBadge>
          <ProofBadge>Real Results</ProofBadge>
        </div>
      </div>
      <div className="solution-visuals">
        <ProductScreenshot
          src="/deck-assets/supplied/welcome-transparent.webp"
          alt="Kouponly creator and work discovery screen"
        />
      </div>
    </InvestorSection>
  )
}

function Market() {
  return (
    <InvestorSection number={4} label="Market opportunity" tone="ink">
      <div className="section-intro section-intro--split">
        <p className="kicker">The opportunity</p>
        <h2>Young India is already moving.</h2>
        <p className="lede">
          Mobile-first consumers discover, decide, and share in real time. Kouponly meets
          them at the moment of choice.
        </p>
      </div>
      <img
        className="market-suite-image"
        src="/deck-assets/supplied/journey-flow.webp"
        alt="Kouponly app screens for profile, discovery, and creator campaigns"
      />
      <ul className="metric-grid">
        {marketStats.map((stat) => (
          <li className="metric-card" key={stat.label}>
            <b>{stat.label}</b>
            <strong>{stat.value}</strong>
            <p>{stat.note}</p>
          </li>
        ))}
      </ul>
    </InvestorSection>
  )
}

function Verification() {
  return (
    <InvestorSection number={5} label="Technology" tone="lime">
      <div className="section-intro section-intro--split">
        <p className="kicker">Trust, built in</p>
        <h2>Real students. Real value.</h2>
      </div>
      <ol className="verification-grid">
        {verificationSteps.map((step, index) => (
          <li key={step.title}>
            <span className="verification-grid__number" aria-hidden="true">
              0{index + 1}
            </span>
            <p className="verification-grid__timing">{step.timing}</p>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </InvestorSection>
  )
}

function FounderProfile({ founder, number }: { founder: Founder; number: number }) {
  return (
    <InvestorSection
      number={number}
      label={founder.fullName}
      tone={number === 8 ? 'wine' : 'paper'}
      className="founder-profile"
    >
      <div className="founder-profile__identity">
        <div className="founder-profile__portrait">
          <img src={`/deck-assets/supplied/${founder.id}.webp`} alt={founder.name} />
          <a
            className="founder-profile__linkedin"
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <div>
          <p className="kicker">{founder.role}</p>
          <h2>{founder.focus}</h2>
        </div>
      </div>
      <ul className="achievement-list">
        {founder.achievements.map((achievement) => (
          <li key={achievement}>{achievement}</li>
        ))}
      </ul>
    </InvestorSection>
  )
}

function Ask() {
  return (
    <InvestorSection number={8} label="The ask" tone="ink" className="ask-section">
      <div className="ask-ticket">
        <p className="kicker">The seed round</p>
        <h2>₹10 crore. 10% equity.</h2>
        <p>
          Build the product. Grow the team. Expand the network. Create the place students
          check before they go out.
        </p>
        <a className="button button--lime" href="#slide-10">
          Let’s talk
        </a>
      </div>
    </InvestorSection>
  )
}

function Projections() {
  return (
    <InvestorSection number={9} label="Five-year outlook" tone="paper">
      <div className="section-intro section-intro--split">
        <p className="kicker">The five-year view</p>
        <h2>Start focused. Scale with momentum.</h2>
        <p className="lede">
          Revenue scales from early traction to ₹1,650 Cr by Year 5, driven by increasing
          market penetration and geographic expansion.
        </p>
      </div>
      <div className="projection-grid">
        <figure>
          <figcaption>
            <span>Revenue</span>
            <strong>₹ crore</strong>
          </figcaption>
          <div className="revenue-chart" aria-label="Revenue in crores (INR) by year">
            <div className="revenue-chart__axis" aria-hidden="true">
              {[2000, 1500, 1000, 500, 0].map((value) => (
                <span key={value}>₹{value.toLocaleString('en-IN')} Cr</span>
              ))}
            </div>
            <div className="revenue-chart__plot">
              {[2000, 1500, 1000, 500].map((value) => (
                <i key={value} style={{ top: `${100 - (value / 2000) * 100}%` }} />
              ))}
              <div className="revenue-chart__bars">
                {projectionYears.map((item) => (
                  <div
                    key={item.year}
                    className={`revenue-chart__year revenue-chart__year--${item.year}`}
                  >
                    <strong className="revenue-chart__value">
                      {item.revenueCr === 0 ? 'Minimal' : `₹${item.revenueCr} Cr`}
                    </strong>
                    <i
                      className="revenue-chart__bar"
                      style={{
                        height: `${Math.max((item.revenueCr / 2000) * 100, 0.5)}%`,
                      }}
                      aria-hidden="true"
                    />
                    <span>Year {item.year}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="revenue-chart__milestones">
              {projectionYears.map((item) => (
                <div key={item.year}>
                  <strong>Year {item.year}</strong>
                  <span>{item.outlook}</span>
                </div>
              ))}
            </div>
          </div>
        </figure>
      </div>
      <table className="sr-only">
        <caption>Illustrative Kouponly revenue outlook by year in crores (INR)</caption>
        <thead>
          <tr>
            <th>Year</th>
            <th>Revenue (crores INR)</th>
            <th>Outlook</th>
          </tr>
        </thead>
        <tbody>
          {projectionYears.map((item) => (
            <tr key={item.year}>
              <td>{item.year}</td>
              <td>{item.revenueCr}</td>
              <td>{item.outlook}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </InvestorSection>
  )
}

function ContactCard({ founder }: { founder: Founder }) {
  const phoneHref = founder.phone.replace(/\s/g, '')

  return (
    <article className="contact-card">
      <p className="kicker">{founder.role}</p>
      <h3>{founder.fullName}</h3>
      <a href={`mailto:${founder.email}`}>{founder.email}</a>
      <a href={`tel:${phoneHref}`}>{founder.phone}</a>
      <a href={founder.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn profile <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}

function Contact() {
  return (
    <InvestorSection number={10} label="Contact" tone="lime" className="contact-section">
      <div className="section-intro section-intro--compact">
        <p className="kicker">The next step</p>
        <h2>Let’s disrupt the market together</h2>
        <p className="contact-section__email">
          General enquiries: <a href="mailto:info@kouponly.in">info@kouponly.in</a>
        </p>
      </div>
      <div className="contact-grid">
        {founders.map((founder) => (
          <ContactCard founder={founder} key={founder.id} />
        ))}
      </div>
    </InvestorSection>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a href="#slide-1" aria-label="Back to Kouponly overview">
        <Brand />
      </a>
      <p>Investor overview · Management estimates noted throughout.</p>
      <div className="site-footer__links">
        <a href="mailto:info@kouponly.in">info@kouponly.in</a>
        <a href="/support">Support</a>
        <a href="/delete-account">Delete account</a>
        <a href="/privacy">Privacy policy</a>
        <a href="https://kouponly.com" target="_blank" rel="noopener noreferrer">
          kouponly.com <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  )
}

type WaitlistStatus = 'idle' | 'submitting' | 'success' | 'error'
type TurnstileStatus = 'loading' | 'ready' | 'error'
type AdminStatus = 'idle' | 'submitting' | 'error'

type WaitlistEntry = {
  id: number
  name: string
  email: string
  phone: string
  instagram_handle: string
  created_at: string
}

type Country = { name: string; code: string; dialCode: string }

const countries: Country[] = [
  { name: 'India', code: 'IN', dialCode: '+91' },
  { name: 'Qatar', code: 'QA', dialCode: '+974' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '+971' },
  { name: 'United States', code: 'US', dialCode: '+1' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44' },
  { name: 'Canada', code: 'CA', dialCode: '+1' },
  { name: 'Australia', code: 'AU', dialCode: '+61' },
  { name: 'Bangladesh', code: 'BD', dialCode: '+880' },
  { name: 'Bahrain', code: 'BH', dialCode: '+973' },
  { name: 'France', code: 'FR', dialCode: '+33' },
  { name: 'Germany', code: 'DE', dialCode: '+49' },
  { name: 'Indonesia', code: 'ID', dialCode: '+62' },
  { name: 'Ireland', code: 'IE', dialCode: '+353' },
  { name: 'Italy', code: 'IT', dialCode: '+39' },
  { name: 'Japan', code: 'JP', dialCode: '+81' },
  { name: 'Kenya', code: 'KE', dialCode: '+254' },
  { name: 'Kuwait', code: 'KW', dialCode: '+965' },
  { name: 'Malaysia', code: 'MY', dialCode: '+60' },
  { name: 'Maldives', code: 'MV', dialCode: '+960' },
  { name: 'Nepal', code: 'NP', dialCode: '+977' },
  { name: 'Netherlands', code: 'NL', dialCode: '+31' },
  { name: 'New Zealand', code: 'NZ', dialCode: '+64' },
  { name: 'Nigeria', code: 'NG', dialCode: '+234' },
  { name: 'Oman', code: 'OM', dialCode: '+968' },
  { name: 'Pakistan', code: 'PK', dialCode: '+92' },
  { name: 'Philippines', code: 'PH', dialCode: '+63' },
  { name: 'Saudi Arabia', code: 'SA', dialCode: '+966' },
  { name: 'Singapore', code: 'SG', dialCode: '+65' },
  { name: 'South Africa', code: 'ZA', dialCode: '+27' },
  { name: 'South Korea', code: 'KR', dialCode: '+82' },
  { name: 'Sri Lanka', code: 'LK', dialCode: '+94' },
  { name: 'Turkey', code: 'TR', dialCode: '+90' },
]

function WaitlistPage() {
  const [termsOpen, setTermsOpen] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const [status, setStatus] = useState<WaitlistStatus>('idle')
  const [message, setMessage] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileStatus, setTurnstileStatus] = useState<TurnstileStatus>('loading')
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const [localPhone, setLocalPhone] = useState('')
  const turnstileContainerRef = useRef<HTMLDivElement>(null)
  const turnstileWidgetIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!termsOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTermsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [termsOpen])

  useEffect(() => {
    let active = true

    const loadCount = async () => {
      try {
        const response = await fetch('/api/waitlist/count')
        if (!response.ok) throw new Error('Count request failed')
        const data = (await response.json()) as { count?: unknown }
        if (active && typeof data.count === 'number') setCount(data.count)
      } catch {
        // The signup form remains usable if the social-proof count is temporarily unavailable.
      }
    }

    void loadCount()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const container = turnstileContainerRef.current
    if (!container) return

    const widgetContainer = document.createElement('div')
    container.replaceChildren(widgetContainer)
    let widgetId: string | undefined
    const render = () => {
      if (!window.turnstile || widgetId) return
      widgetId = window.turnstile.render(widgetContainer, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => {
          setTurnstileToken(token)
          setTurnstileStatus('ready')
        },
        'expired-callback': () => {
          setTurnstileToken('')
          setTurnstileStatus('loading')
          if (widgetId) window.turnstile?.reset(widgetId)
        },
        'error-callback': () => {
          setTurnstileToken('')
          setTurnstileStatus('error')
        },
      })
      turnstileWidgetIdRef.current = widgetId
    }

    let script = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/"]',
    )
    const handleScriptError = () => setTurnstileStatus('error')
    if (window.turnstile) {
      render()
    } else if (script) {
      script.addEventListener('load', render)
      script.addEventListener('error', handleScriptError, { once: true })
    } else {
      script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.addEventListener('load', render)
      script.addEventListener('error', handleScriptError, { once: true })
      document.head.append(script)
    }

    return () => {
      if (widgetId) window.turnstile?.remove(widgetId)
      if (turnstileWidgetIdRef.current === widgetId) {
        turnstileWidgetIdRef.current = null
      }
      script?.removeEventListener('load', render)
      script?.removeEventListener('error', handleScriptError)
      widgetContainer.remove()
    }
  }, [])

  const retryVerification = () => {
    setTurnstileToken('')
    setTurnstileStatus('loading')
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current)
    } else {
      window.location.reload()
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formElement = event.currentTarget
    setStatus('submitting')
    setMessage('')

    if (!turnstileToken) {
      setStatus('error')
      setMessage('Verification is still loading. Please wait a moment and try again.')
      return
    }

    const form = new FormData(formElement)
    const payload = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      phone: `${selectedCountry.dialCode} ${localPhone}`,
      instagramHandle: String(form.get('instagramHandle') ?? ''),
      website: String(form.get('website') ?? ''),
      turnstileToken,
    }

    try {
      const response = await fetch('/api/waitlist/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await response.json()) as { count?: unknown; message?: unknown }

      if (!response.ok) {
        setTurnstileToken('')
        setTurnstileStatus('loading')
        if (turnstileWidgetIdRef.current) {
          window.turnstile?.reset(turnstileWidgetIdRef.current)
        }
        setStatus('error')
        setMessage(
          data.message === 'Complete the verification before joining the waitlist.'
            ? 'Verification expired. It has been refreshed—please try again.'
            : typeof data.message === 'string'
              ? data.message
              : 'Unable to join the waitlist.',
        )
        return
      }

      if (typeof data.count === 'number') setCount(data.count)
      formElement.reset()
      setLocalPhone('')
      setSelectedCountry(countries[0])
      setTurnstileToken('')
      setTurnstileStatus('loading')
      if (turnstileWidgetIdRef.current) {
        window.turnstile?.reset(turnstileWidgetIdRef.current)
      }
      setStatus('success')
      setMessage('')
    } catch {
      setTurnstileToken('')
      setTurnstileStatus('loading')
      if (turnstileWidgetIdRef.current) {
        window.turnstile?.reset(turnstileWidgetIdRef.current)
      }
      setStatus('error')
      setMessage('We could not reach the waitlist right now. Please try again.')
    }
  }

  return (
    <div className="waitlist-page">
      <a className="skip-link" href="#waitlist-form">
        Skip to waitlist form
      </a>
      <header className="waitlist-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        <a className="waitlist-header__back" href="/">
          Back to Kouponly
        </a>
      </header>
      <main className="waitlist-main">
        <section className="waitlist-intro" aria-labelledby="waitlist-title">
          <p className="kicker">Kouponly is coming</p>
          <h1 id="waitlist-title">Get early access to Kouponly.</h1>
          <p>
            Get student-only deals and opportunities when Kouponly launches in your city.
          </p>
          <div className="waitlist-count" aria-live="polite">
            <strong>{count === null ? '—' : count.toLocaleString()}</strong>
            <span>people have joined the waitlist</span>
          </div>
        </section>
        <section className="waitlist-card" aria-labelledby="waitlist-form-title">
          {status === 'success' ? (
            <div className="waitlist-confirmation" role="status">
              <h2 id="waitlist-form-title">Congratulations, you're in the waitlist.</h2>
            </div>
          ) : (
            <>
              <div className="waitlist-card__topline">
                <span>Early access</span>
                <span aria-hidden="true">01</span>
              </div>
              <h2 id="waitlist-form-title">Save your spot.</h2>
              <p>We’ll let you know when it launches near you.</p>
              <form id="waitlist-form" className="waitlist-form" onSubmit={handleSubmit}>
                <div className="waitlist-form__trap" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <label>
                  Your name
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                <label className="waitlist-form__phone-label">
                  Mobile number
                  <span className="waitlist-form__phone-row">
                    <select
                      className="country-picker"
                      aria-label="Country code"
                      value={selectedCountry.code}
                      onChange={(event) => {
                        const country = countries.find(
                          (item) => item.code === event.target.value,
                        )
                        if (country) setSelectedCountry(country)
                      }}
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.name} ({country.dialCode})
                        </option>
                      ))}
                    </select>
                    <input
                      name="localPhone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      aria-label="Mobile number"
                      placeholder="98765 43210"
                      pattern="[0-9 ()\-]{6,15}"
                      value={localPhone}
                      onChange={(event) => setLocalPhone(event.target.value)}
                      required
                    />
                  </span>
                  <small>Choose a country code, then enter your number.</small>
                </label>
                <label>
                  Instagram handle <span className="optional-label">(optional)</span>
                  <input
                    name="instagramHandle"
                    type="text"
                    autoComplete="off"
                    placeholder="yourhandle"
                    maxLength={30}
                  />
                  <small>Leave blank if you prefer.</small>
                </label>
                <div className="waitlist-form__verification">
                  <div className="waitlist-form__turnstile" ref={turnstileContainerRef} />
                  <p className="waitlist-form__verification-status" aria-live="polite">
                    {turnstileStatus === 'ready'
                      ? 'Verification complete.'
                      : turnstileStatus === 'error'
                        ? 'Verification could not load. Check your connection or privacy blocker.'
                        : 'Checking verification…'}
                  </p>
                  {turnstileStatus === 'error' ? (
                    <button
                      className="waitlist-form__verification-retry"
                      type="button"
                      onClick={retryVerification}
                    >
                      Retry verification
                    </button>
                  ) : null}
                </div>
                <button
                  className="waitlist-form__submit"
                  type="submit"
                  disabled={status === 'submitting' || turnstileStatus !== 'ready'}
                >
                  {status === 'submitting'
                    ? 'Joining waitlist…'
                    : turnstileStatus === 'ready'
                      ? 'Join the waitlist'
                      : 'Waiting for verification…'}
                </button>
                <p className="waitlist-form__notice">
                  No spam. We’ll only contact you about Kouponly. Read our{' '}
                  <a href="/privacy">privacy policy</a>.
                </p>
                <p className="waitlist-form__instagram">
                  Follow{' '}
                  <a
                    href="https://www.instagram.com/kouponly/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @kouponly
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://www.instagram.com/kouponly.in/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @kouponly.in
                  </a>{' '}
                  on Instagram.
                </p>
                {message ? (
                  <p
                    className={`waitlist-form__message waitlist-form__message--${status}`}
                    role={status === 'error' ? 'alert' : 'status'}
                  >
                    {message}
                  </p>
                ) : null}
              </form>
            </>
          )}
        </section>
      </main>
      <div className="waitlist-terms">
        <section
          id="waitlist-terms-panel"
          className="waitlist-terms__panel"
          aria-labelledby="waitlist-terms-title"
          hidden={!termsOpen}
        >
          <div className="waitlist-terms__heading">
            <h2 id="waitlist-terms-title">
              Kouponly Giveaway – Terms &amp; Conditions
            </h2>
            <button
              type="button"
              aria-label="Close terms and conditions"
              onClick={() => setTermsOpen(false)}
            >
              ×
            </button>
          </div>
          <ol>
            <li>
              <strong>Giveaway Period:</strong> The giveaway is valid only for the first
              month from the official launch date of the Kouponly waitlist.
            </li>
            <li>
              <strong>Minimum Participation Requirement:</strong> The giveaway will only
              be conducted if the Kouponly waitlist reaches 15,000 registered users
              within the first month.
            </li>
            <li>
              <strong>Cancellation Condition:</strong> If the waitlist does not reach
              15,000 registered users by the end of the first month, the giveaway will
              be automatically cancelled and declared invalid.
            </li>
            <li>
              <strong>No Extension:</strong> Registrations received after the
              first-month deadline will not count towards the giveaway target. The
              giveaway will not be extended beyond the specified period.
            </li>
            <li>
              <strong>Prize Distribution:</strong> Prizes will only be awarded if the
              minimum participation requirement is met within the specified timeframe.
            </li>
          </ol>
        </section>
        <button
          className="waitlist-terms__toggle"
          type="button"
          aria-expanded={termsOpen}
          aria-controls="waitlist-terms-panel"
          onClick={() => setTermsOpen((open) => !open)}
        >
          Terms &amp; Conditions
        </button>
      </div>
      <footer className="waitlist-footer">
        <span>kouponly</span>
        <span className="waitlist-footer__links">
          <a href="/privacy">Privacy policy</a>
          <a href="mailto:info@kouponly.in">info@kouponly.in</a>
        </span>
      </footer>
    </div>
  )
}

function PrivacyPage() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        <a className="waitlist-header__back" href="/waitlist">
          Waitlist <span aria-hidden="true">↗</span>
        </a>
      </header>
      <main className="privacy-main">
        <p className="kicker">Privacy policy</p>
        <h1>Your information, plainly explained.</h1>
        <p className="privacy-lede">Updated 3 December 2026</p>
        <div className="privacy-content">
          <section>
            <h2>What we collect</h2>
            <p>
              When you join the waitlist, we collect your name, email address, mobile
              number, and optional Instagram handle. Our signup form also uses Cloudflare
              Turnstile to help prevent spam and abuse.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              We use these details to manage the waitlist, contact you about Kouponly
              launch updates, and protect the form from fraudulent signups. We do not sell
              your personal information.
            </p>
          </section>
          <section>
            <h2>Who can access it</h2>
            <p>
              Kouponly’s authorised team can access waitlist records when needed to run
              the launch. We use Cloudflare to host this site, verify signups, and store
              the waitlist. We share information only with service providers needed for
              those purposes or when required by law.
            </p>
          </section>
          <section>
            <h2>Retention and your choices</h2>
            <p>
              We keep your waitlist details while they are needed for the launch and its
              follow-up communications. You can ask to access, correct, or delete your
              details, or stop receiving updates, by emailing{' '}
              <a href="mailto:info@kouponly.in">info@kouponly.in</a>.
            </p>
          </section>
          <section>
            <h2>Kouponly mobile app</h2>
            <p>
              Kouponly Private Limited processes account details such as your name, email,
              phone number, date of birth, city, and profile photo, where provided. We also
              process saved vendors and offers, referrals, redemptions, and support messages.
              Student verification uses the school email, any student ID image you choose to
              submit, and the review outcome. Only authorized reviewers can see submitted ID
              images. Approved images are scheduled for deletion seven days after approval.
              If you cancel a request, contact us to request image removal.
            </p>
            <p>
              With your permission, the app uses foreground location on your device to
              calculate nearby results. This feature does not send those coordinates to
              Kouponly servers. For notifications, we store your device’s push token,
              platform, and account association. When analytics are enabled, PostHog receives
              screen names, events such as search submissions and redemptions, basic app
              or device information, and an account identifier when you sign in. We do not
              send the text of your search in those events or record session replays.
            </p>
            <p>
              We use these details to run and secure accounts, verify student eligibility,
              support redemptions and referrals, deliver notifications, and improve the app.
              Our service providers include Supabase for app data, Resend for email, PostHog
              for analytics, and Expo, Apple, and Google for notifications. Vendors receive
              the redemption details they need to honor an offer. Kouponly accounts are for
              people aged 18 or older.
            </p>
          </section>
          <section>
            <h2>Delete your app account or data</h2>
            <p>
              Open Profile Details in the app or <a href="/delete-account">request deletion online</a>.
              We retain information only as needed for the purposes described here, including
              security, dispute resolution, and legal requirements. Some records and backups
              may remain for those reasons or until their normal deletion cycle.
            </p>
          </section>
          <section>
            <h2>Links to other platforms</h2>
            <p>
              Our site links to Instagram and LinkedIn. Those platforms handle information
              under their own privacy policies once you leave Kouponly.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              For privacy questions, contact{' '}
              <a href="mailto:info@kouponly.in">info@kouponly.in</a>. We may update this
              policy as the product evolves, and will post the current version here.
            </p>
          </section>
        </div>
      </main>
      <footer className="privacy-footer">
        <span>© 2026 Kouponly</span>
        <a href="/waitlist">Join the waitlist</a>
      </footer>
    </div>
  )
}

function TermsPage() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        <a className="waitlist-header__back" href="/">
          Back to Kouponly
        </a>
      </header>
      <main className="privacy-main">
        <p className="kicker">Terms and Conditions</p>
        <h1>Simple terms for using Kouponly.</h1>
        <p className="privacy-lede">Effective 15 August 2026</p>
        <div className="privacy-content">
          <section>
            <h2>Using Kouponly</h2>
            <p>
              Kouponly helps students discover relevant offers, experiences, and
              opportunities. By using this site, you agree to use it lawfully and not to
              misuse, disrupt, or attempt to gain unauthorised access to any part of it.
            </p>
          </section>
          <section>
            <h2>Waitlist information</h2>
            <p>
              Joining the waitlist does not guarantee access, membership, or availability
              of any offer. Launch timing, eligibility, and availability may change as
              Kouponly develops.
            </p>
          </section>
          <section>
            <h2>Offers and third-party services</h2>
            <p>
              Offers, events, and services may be provided by third parties. Their terms,
              availability, and fulfilment are their responsibility. Links to external
              platforms are provided for convenience and are governed by those platforms’
              own terms.
            </p>
          </section>
          <section>
            <h2>Changes and contact</h2>
            <p>
              We may update these terms as the product evolves. For questions about these
              terms, contact <a href="mailto:info@kouponly.in">info@kouponly.in</a>.
            </p>
          </section>
        </div>
      </main>
      <footer className="privacy-footer">
        <span>© 2026 Kouponly</span>
        <a href="/waitlist">Join the waitlist</a>
      </footer>
    </div>
  )
}

function SupportPage() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        <a className="waitlist-header__back" href="/waitlist">
          Join the waitlist
        </a>
      </header>
      <main className="privacy-main">
        <p className="kicker">Support</p>
        <h1>We’re here to help.</h1>
        <p className="privacy-lede">
          Questions about Kouponly or the waitlist? Send us an email and our team will
          get back to you.
        </p>
        <div className="privacy-content">
          <section>
            <h2>Contact our team</h2>
            <p>
              Email <a href="mailto:info@kouponly.in">info@kouponly.in</a> and include
              any details that will help us understand your question.
            </p>
          </section>
        </div>
      </main>
      <footer className="privacy-footer">
        <span>© 2026 Kouponly</span>
        <a href="/privacy">Privacy policy</a>
      </footer>
    </div>
  )
}

function DeleteAccountPage() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        <a className="waitlist-header__back" href="/privacy">
          Privacy policy
        </a>
      </header>
      <main className="privacy-main">
        <p className="kicker">Account and data deletion</p>
        <h1>Request deletion of your Kouponly account.</h1>
        <div className="privacy-content">
          <section>
            <h2>How to request deletion</h2>
            <p>
              Email us from the address associated with your Kouponly account. Include
              “Delete my Kouponly account” in the subject. We may contact you to verify
              that you own the account before processing the request.
            </p>
            <p>
              <a href="mailto:info@kouponly.in?subject=Delete%20my%20Kouponly%20account">
                Request account deletion at info@kouponly.in
              </a>
            </p>
            <p>You can also delete your account from Profile Details in the Kouponly app.</p>
          </section>
          <section>
            <h2>What is deleted and what may be retained</h2>
            <p>
              After verifying your request, we remove your Kouponly account, profile,
              and account-owned avatar files. You can also use the email link above to
              request deletion of specific data, such as an uploaded student ID image.
              We may retain redemption, referral, or security records where needed for
              legal obligations, fraud prevention, or dispute resolution. Backups may
              remain until their normal deletion
              cycle. Data stored locally on your device may remain until you clear the
              app’s storage or uninstall it. See our{' '}
              <a href="/privacy">Privacy Policy</a> for more details.
            </p>
          </section>
        </div>
      </main>
      <footer className="privacy-footer">
        <span>© 2026 Kouponly</span>
        <a href="/">Kouponly home</a>
      </footer>
    </div>
  )
}

function EcosystemSection({
  number,
  label,
  tone = 'paper',
  className = '',
  hideLabel = false,
  children,
}: InvestorSectionProps) {
  return (
    <section
      id={`slide-${number}`}
      className={`investor-section ecosystem-section ecosystem-section--${tone} ${className}`}
      aria-labelledby={hideLabel ? undefined : `ecosystem-section-${number}`}
      aria-label={hideLabel ? label : undefined}
    >
      <div className="ecosystem-shell">
        {!hideLabel && (
          <div className="ecosystem-label" id={`ecosystem-section-${number}`}>
            <span>kouponly.com</span>
            <strong>{label}</strong>
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

function BrandsPage() {
  return (
    <div className="secondary-page brands-page">
      <a className="skip-link" href="#brands-content">
        Skip to content
      </a>
      <header className="secondary-header">
        <a className="student-header__logo" href="/">
          <Brand dark />
        </a>
        <a className="student-header__cta" href="mailto:info@kouponly.in">
          Talk to the team ↗
        </a>
      </header>
      <main id="brands-content">
        <section className="secondary-hero">
          <p className="eyebrow">For brands</p>
          <h1>Reach verified students without wasting your marketing budget.</h1>
          <p>
            Put relevant offers and experiences in front of students ready to discover
            them.
          </p>
          <a className="ecosystem-button" href="mailto:info@kouponly.in">
            Partner with Kouponly ↗
          </a>
        </section>
        <section className="secondary-grid">
          <article>
            <span>01</span>
            <h2>Reach the right audience</h2>
            <p>Show up where verified students discover value.</p>
          </article>
          <article>
            <span>02</span>
            <h2>Make offers easy to find</h2>
            <p>Promote student deals and experiences in one place.</p>
          </article>
          <article>
            <span>03</span>
            <h2>Build lasting affinity</h2>
            <p>Turn a timely discount into a lasting relationship.</p>
          </article>
        </section>
      </main>
      <footer className="student-footer">
        <Brand dark />
        <span>
          <a href="/support">Support</a> · <a href="/delete-account">Delete account</a> · Questions?{' '}
          <a href="mailto:info@kouponly.in">info@kouponly.in</a>
        </span>
      </footer>
    </div>
  )
}

function InvestorsPage() {
  const [activeSection] = useState('slide-1')
  return (
    <div className="investor-page">
      <SiteHeader activeSection={activeSection} items={investorNavigation} />
      <main>
        <Intro />
        <Problem />
        <Solution />
        <Market />
        <Verification />
        <FounderProfile founder={founders[0]} number={6} />
        <Ask />
        <Projections />
        <FounderProfile founder={founders[1]} number={9} />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}

const textAccentAnimation = {
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: 54,
  w: 120,
  h: 12,
  nm: 'Kouponly text accent',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'lime line',
      sr: 1,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 10, s: [100] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [60, 6, 0] },
        a: { a: 0, k: [60, 6, 0] },
        s: { a: 1, k: [{ t: 0, s: [0, 100, 100] }, { t: 32, s: [100, 100, 100] }] },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ty: 'rc',
              d: 1,
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [108, 4] },
              r: { a: 0, k: 2 },
              nm: 'lime stroke',
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.757, 1, 0.447, 1] },
              o: { a: 0, k: 100 },
              r: 1,
              nm: 'lime fill',
            },
            {
              ty: 'tr',
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
              nm: 'transform',
            },
          ],
          nm: 'lime line',
          bm: 0,
          hd: false,
        },
      ],
      ip: 0,
      op: 54,
      st: 0,
      bm: 0,
    },
  ],
}

type AnimatedTextProps = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  className?: string
  id?: string
  ariaLabel?: string
  children: ReactNode
}

type LottieSvgComponent = (props: {
  as?: 'span'
  src: object
  className?: string
  autoplay?: boolean
  loop?: boolean
  'aria-hidden'?: boolean | 'true' | 'false'
}) => ReactNode

function AnimatedText({
  as: Element = 'span',
  className = '',
  id,
  ariaLabel,
  children,
}: AnimatedTextProps) {
  const [LottieSvg, setLottieSvg] = useState<LottieSvgComponent | null>(null)

  useEffect(() => {
    const runtimeProcess = (globalThis as {
      process?: { env?: { NODE_ENV?: string } }
    }).process
    if (runtimeProcess?.env?.NODE_ENV === 'test') return

    let active = true
    void import('lottie-react').then(({ LottieSvg: Component }) => {
      if (active) setLottieSvg(() => Component)
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <Element
      id={id}
      aria-label={ariaLabel}
      className={`redesign-lottie-text ${className}`}
    >
      <span className="redesign-lottie-text__content">{children}</span>
      {LottieSvg ? (
        <LottieSvg
          as="span"
          className="redesign-lottie-text__accent"
          src={textAccentAnimation}
          autoplay
          loop={false}
          aria-hidden="true"
        />
      ) : null}
    </Element>
  )
}

function useLandingScrollEffects() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('.redesign-scroll-reveal'),
    )
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    )

    targets.forEach((target) => observer.observe(target))

    return () => observer.disconnect()
  }, [])
}

function StudentHome() {
  useLandingScrollEffects()

  return (
    <div className="redesign-home">
      <a className="skip-link" href="#main-content">
        Skip to Kouponly
      </a>
      <header className="redesign-header">
        <a className="redesign-header__logo" href="#hero" aria-label="Kouponly home">
          <Brand dark />
        </a>
        <nav className="redesign-header__actions" aria-label="Primary navigation">
          <a className="redesign-header__cta redesign-header__cta--secondary" href="/founders">
            <AnimatedText as="span">Meet the founders</AnimatedText>
          </a>
          <a className="redesign-header__cta" href="/waitlist">
            <AnimatedText as="span">Join the waitlist</AnimatedText>
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section
          id="hero"
          className="redesign-section redesign-hero"
          aria-labelledby="hero-title"
        >
          <div className="redesign-section__inner redesign-scroll-reveal redesign-scroll-reveal--hero">
            <AnimatedText
              as="h1"
              id="hero-title"
              className="redesign-hero__title"
              ariaLabel="Bridging the gap between Brands & Gen-Z."
            >
              <span className="hero-bridge">
                <span>Bridging</span> <span>the gap</span> <span>between</span>
              </span>
              <span className="hero-audience">
                <span>Brands</span> <span>&amp;</span> <span>Gen-Z.</span>
              </span>
            </AnimatedText>
          </div>
        </section>

        <section
          id="what-is-it"
          className="redesign-section redesign-overview"
          aria-labelledby="what-title"
        >
          <div className="redesign-section__inner">
            <AnimatedText as="div" className="redesign-section__label">01</AnimatedText>
            <div className="redesign-overview__content">
              <AnimatedText as="h2" id="what-title">What is Kouponly?</AnimatedText>
              <AnimatedText as="p">
                A Platform built to bridge the gap between students and businesses in India,
                where students grow, while businesses engage with the next generation.
              </AnimatedText>
            </div>
          </div>
        </section>

        <section
          id="who-is-it-for"
          className="redesign-section redesign-audience"
          aria-labelledby="who-title"
        >
          <div className="redesign-section__inner">
            <AnimatedText as="div" className="redesign-section__label">02</AnimatedText>
            <div className="redesign-audience__content redesign-scroll-reveal">
              <AnimatedText as="h2" id="who-title">Who is it for?</AnimatedText>
              <div className="redesign-audience-panels">
                <article className="redesign-audience-panel redesign-scroll-reveal">
                  <header>
                    <div>
                      <AnimatedText as="h3">Students</AnimatedText>
                    </div>
                  </header>
                  <ul>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Save</AnimatedText>
                      <AnimatedText as="p">
                        Make student life more affordable with exclusive offers and benefits.
                      </AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Earn</AnimatedText>
                      <AnimatedText as="p">
                        Turn your time, creativity, and influence into real earning opportunities.
                      </AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Discover</AnimatedText>
                      <AnimatedText as="p">
                        Find experiences, events, workshops, communities, and things worth showing up for.
                      </AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Grow</AnimatedText>
                      <AnimatedText as="p">
                        Build experience through internships, gigs, projects, and career opportunities.
                      </AnimatedText>
                    </li>
                  </ul>
                </article>
                <article className="redesign-audience-panel redesign-scroll-reveal">
                  <header>
                    <div>
                      <AnimatedText as="h3">Vendors</AnimatedText>
                    </div>
                  </header>
                  <ul>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Reach</AnimatedText>
                      <AnimatedText as="p">
                        Connect directly with a verified and highly relevant student audience.
                      </AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Convert</AnimatedText>
                      <AnimatedText as="p">
                        Turn student attention into visits, trials, purchases, and new customers.
                      </AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Engage</AnimatedText>
                      <AnimatedText as="p">Build relationships that go beyond a single transaction.</AnimatedText>
                    </li>
                    <li className="redesign-scroll-reveal redesign-audience-item-reveal">
                      <AnimatedText as="span">Measure</AnimatedText>
                      <AnimatedText as="p">
                        Track engagement, conversions, and the real impact of every campaign.
                      </AnimatedText>
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section
          id="why"
          className="redesign-section redesign-why-section"
          aria-labelledby="why-title"
        >
          <div className="redesign-section__inner">
            <AnimatedText as="div" className="redesign-section__label">03</AnimatedText>
            <div className="redesign-why-content redesign-scroll-reveal">
              <AnimatedText as="h2" id="why-title">Why?</AnimatedText>
              <AnimatedText as="p">
                Students aren’t just tomorrow’s customers. They’re the future doctors who will
                care for us, the engineers who will build around us, and the entrepreneurs who
                will create what does not yet exist.
              </AnimatedText>
              <AnimatedText as="p">
                They’re the educators who will shape generations, the creators who will influence
                culture, and the leaders who will make decisions that affect us all. Their
                ambitions today will become the world we live in tomorrow.
              </AnimatedText>
            </div>
          </div>
          <div className="redesign-why-cta-wrap">
            <div className="redesign-why-cta-group">
              <a
                className="redesign-why__cta redesign-footer__cta redesign-why__cta--waitlist"
                href="/waitlist"
              >
                <AnimatedText as="span">Join the waitlist</AnimatedText>
              </a>
              <a className="redesign-why__cta redesign-footer__cta" href="/founders">
                <AnimatedText as="span">Meet the founders</AnimatedText>
              </a>
            </div>
          </div>
        </section>
      </main>

      <section
        id="contact"
        className="redesign-section redesign-contact-section"
        aria-labelledby="contact-title"
      >
        <div className="redesign-section__inner">
          <AnimatedText as="div" className="redesign-section__label">04</AnimatedText>
          <div className="redesign-contact-content redesign-scroll-reveal">
            <AnimatedText as="h2" id="contact-title">
              Let’s build the student ecosystem together.
            </AnimatedText>
            <AnimatedText as="p">
              Questions, partnerships, or just want to say hello? Reach us at
            </AnimatedText>
            <a className="redesign-contact__email" href="mailto:info@kouponly.in">
              info@kouponly.in
            </a>
          </div>
        </div>
      </section>

      <footer className="redesign-footer">
        <Brand dark />
        <nav className="redesign-footer__links" aria-label="Legal links">
          <a className="redesign-footer__link" href="/support">
            Support
          </a>
          <a className="redesign-footer__link" href="/privacy">
            Privacy Policy
          </a>
          <a className="redesign-footer__link" href="/terms">
            Terms and Conditions
          </a>
        </nav>
      </footer>
    </div>
  )
}

function FoundersPage() {
  return (
    <div className="redesign-home">
      <a className="skip-link" href="#founders-content">
        Skip to founders
      </a>
      <header className="redesign-header">
        <a className="redesign-header__logo" href="/" aria-label="Kouponly home">
          <Brand dark />
        </a>
        <a className="redesign-header__cta" href="/waitlist">
          Join the waitlist
        </a>
      </header>

      <main id="founders-content">
        <section
          id="founders"
          className="redesign-section redesign-founders"
          aria-labelledby="founders-title"
        >
          <div className="redesign-founders__inner">
            <p className="redesign-section__label">Meet the founders</p>
            <h2 id="founders-title">The people behind Kouponly.</h2>
            <div className="redesign-founders__grid">
              {founders.map((founder) => (
                <article key={founder.id} className="redesign-founder-card">
                  <div className="redesign-founder-card__image">
                    <img
                      src={`/deck-assets/supplied/${founder.id}.webp`}
                      alt={founder.name}
                    />
                  </div>
                  <div className="redesign-founder-card__body">
                    <p>{founder.role}</p>
                    <h3>{founder.fullName}</h3>
                    <span>{founder.focus}</span>
                    <a
                      className="redesign-founder-card__linkedin"
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                    <ul className="redesign-founder-card__achievements">
                      {founder.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="redesign-footer">
        <a href="/" aria-label="Kouponly home">
          <Brand dark />
        </a>
        <a className="redesign-footer__cta" href="/waitlist">
          Join the waitlist
        </a>
      </footer>
    </div>
  )
}

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [status, setStatus] = useState<AdminStatus>('idle')
  const [message, setMessage] = useState('')
  const [entries, setEntries] = useState<WaitlistEntry[]>([])
  const [total, setTotal] = useState<number | null>(null)
  const [loadingEntries, setLoadingEntries] = useState(false)

  const loadEntries = async (offset = 0) => {
    setLoadingEntries(true)
    setMessage('')
    try {
      const response = await fetch(
        '/api/admin/entries?limit=100&offset=' + offset + '&request=' + Date.now(),
      )
      const data = (await response.json()) as {
        entries?: WaitlistEntry[]
        count?: number
        message?: string
      }
      if (response.status === 401) {
        setAuthenticated(false)
        setEntries([])
        setTotal(null)
        return
      }
      if (!response.ok || !Array.isArray(data.entries)) {
        setMessage(data.message ?? 'Unable to load waitlist entries.')
        return
      }
      setEntries((current) =>
        offset === 0 ? data.entries! : [...current, ...data.entries!],
      )
      if (typeof data.count === 'number') setTotal(data.count)
    } catch {
      setMessage('Unable to load waitlist entries.')
    } finally {
      setLoadingEntries(false)
    }
  }

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('submitting')
    setMessage('')
    const credentials = new FormData(form)

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: String(credentials.get('email') ?? ''),
          password: String(credentials.get('password') ?? ''),
        }),
      })
      const data = (await response.json()) as { message?: string }
      if (!response.ok) {
        setStatus('error')
        setMessage(data.message ?? 'Unable to sign in.')
        return
      }
      setAuthenticated(true)
      setStatus('idle')
      form.reset()
      void loadEntries()
    } catch {
      setStatus('error')
      setMessage('Unable to sign in. Check your connection and try again.')
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    setAuthenticated(false)
    setEntries([])
    setTotal(null)
    setMessage('')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <a className="site-logo" href="/" aria-label="Kouponly home">
          <Brand />
        </a>
        {authenticated ? (
          <button className="admin-logout" type="button" onClick={handleLogout}>
            Sign out
          </button>
        ) : (
          <a className="admin-header__back" href="/waitlist">
            Waitlist <span aria-hidden="true">↗</span>
          </a>
        )}
      </header>
      <main className="admin-main">
        {!authenticated ? (
          <section className="admin-login" aria-labelledby="admin-title">
            <p className="kicker">Private workspace</p>
            <h1 id="admin-title">Waitlist records.</h1>
            <p>Sign in to review the details submitted by prospective members.</p>
            <form onSubmit={handleLogin}>
              <label>
                Administrator email
                <input name="email" type="email" autoComplete="username" required />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </label>
              <button type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Signing in…' : 'Open waitlist'}
              </button>
              {message ? (
                <p className="admin-message" role="alert">
                  {message}
                </p>
              ) : null}
            </form>
          </section>
        ) : (
          <section className="admin-records" aria-labelledby="records-title">
            <div className="admin-records__heading">
              <div>
                <p className="kicker">Waitlist administration</p>
                <h1 id="records-title">Every signup, in one place.</h1>
              </div>
              <div className="admin-records__actions">
                <div className="admin-total" aria-live="polite">
                  <strong>{total === null ? '—' : total.toLocaleString()}</strong>
                  <span>total signups</span>
                </div>
                <a className="admin-export" href="/api/admin/export">
                  Export CSV <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            {message ? (
              <p className="admin-message" role="alert">
                {message}
              </p>
            ) : null}
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Mobile</th>
                    <th scope="col">Instagram</th>
                    <th scope="col">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.name}</td>
                      <td>
                        <a href={'mailto:' + entry.email}>{entry.email}</a>
                      </td>
                      <td>
                        <a href={'tel:' + entry.phone.replaceAll(' ', '')}>
                          {entry.phone}
                        </a>
                      </td>
                      <td>
                        {entry.instagram_handle ? (
                          <a
                            href={
                              'https://www.instagram.com/' + entry.instagram_handle + '/'
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            @{entry.instagram_handle}
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>{new Date(entry.created_at + 'Z').toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!loadingEntries && entries.length === 0 ? (
                <p className="admin-empty">No one has joined the waitlist yet.</p>
              ) : null}
            </div>
            {entries.length < (total ?? 0) ? (
              <button
                className="admin-load-more"
                type="button"
                disabled={loadingEntries}
                onClick={() => void loadEntries(entries.length)}
              >
                {loadingEntries ? 'Loading…' : 'Load more signups'}
              </button>
            ) : null}
          </section>
        )}
      </main>
    </div>
  )
}

function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState('slide-1')

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('.investor-section'),
    )
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const revealObserver =
      'IntersectionObserver' in window && !reducedMotion
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-visible')
                  revealObserver?.unobserve(entry.target)
                }
              })
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
          )
        : null

    sections.forEach((section) => {
      if (revealObserver) revealObserver.observe(section)
      else section.classList.add('is-visible')
    })

    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      const marker = Math.min(180, window.innerHeight * 0.28)
      const active =
        sections.find((section) => {
          const rect = section.getBoundingClientRect()
          return rect.top <= marker && rect.bottom > marker
        }) ?? sections[0]

      if (!active) return
      setActiveSection(active.id)
      if (window.location.hash !== `#${active.id}`) {
        window.history.replaceState(null, '', `#${active.id}`)
      }
    }

    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    const scrollToHash = (hash: string, behavior: ScrollBehavior) => {
      if (!/^#slide-\d+$/.test(hash)) return
      const target = document.querySelector<HTMLElement>(hash)
      target?.scrollIntoView({ behavior, block: 'start' })
    }

    const handleInternalLink = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#slide-"]')
      if (!anchor) return
      event.preventDefault()
      const hash = anchor.hash
      window.history.replaceState(null, '', hash)
      scrollToHash(hash, reducedMotion ? 'auto' : 'smooth')
    }

    const handleHashChange = () =>
      scrollToHash(window.location.hash, reducedMotion ? 'auto' : 'smooth')

    document.addEventListener('click', handleInternalLink)
    window.addEventListener('scroll', queueUpdate, { passive: true })
    window.addEventListener('resize', queueUpdate)
    window.addEventListener('hashchange', handleHashChange)

    const initialFrame = window.requestAnimationFrame(() => {
      if (window.location.hash) scrollToHash(window.location.hash, 'auto')
      updateActiveSection()
    })

    return () => {
      revealObserver?.disconnect()
      document.removeEventListener('click', handleInternalLink)
      window.removeEventListener('scroll', queueUpdate)
      window.removeEventListener('resize', queueUpdate)
      window.removeEventListener('hashchange', handleHashChange)
      window.cancelAnimationFrame(initialFrame)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return activeSection
}

export default function App() {
  if (
    window.location.pathname === '/investors' ||
    window.location.pathname === '/investors/'
  ) {
    return <InvestorsPage />
  }

  if (window.location.pathname === '/brands' || window.location.pathname === '/brands/') {
    return <BrandsPage />
  }

  if (
    window.location.pathname === '/founders' ||
    window.location.pathname === '/founders/'
  ) {
    return <FoundersPage />
  }

  if (window.location.pathname === '/admin' || window.location.pathname === '/admin/') {
    return <AdminPage />
  }

  if (
    window.location.pathname === '/waitlist' ||
    window.location.pathname === '/waitlist/'
  ) {
    return <WaitlistPage />
  }

  if (
    window.location.pathname === '/privacy' ||
    window.location.pathname === '/privacy/'
  ) {
    return <PrivacyPage />
  }

  if (
    window.location.pathname === '/terms' ||
    window.location.pathname === '/terms/'
  ) {
    return <TermsPage />
  }

  if (window.location.pathname === '/support' || window.location.pathname === '/support/') {
    return <SupportPage />
  }

  if (
    window.location.pathname === '/delete-account' ||
    window.location.pathname === '/delete-account/'
  ) {
    return <DeleteAccountPage />
  }

  return <StudentHome />
}
