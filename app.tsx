import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Aircraft', href: '#aircraft' },
  { label: 'Contact', href: '#contact' },
]

const AIRCRAFT = [
  {
    id: 'AX-7',
    name: 'AX-7 Vortex',
    category: 'Regular Class',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1586063029643-fd87377743ef?w=700&h=460&fit=crop&auto=format',
    specs: {
      Wingspan: '2.80 m',
      'Max Takeoff Weight': '6.5 kg',
      Propulsion: 'Electric Brushless',
      'Top Speed': '110 km/h',
      'Wing Loading': '32 N/m²',
    },
    highlights: ['Carbon fiber monocoque', 'Folding payload bay', 'Custom ESC firmware'],
    award: '1st Place — SAE Aerodesign East 2024',
  },
  {
    id: 'AX-6',
    name: 'AX-6 Meridian',
    category: 'Micro Class',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1505415571445-bede25399caa?w=700&h=460&fit=crop&auto=format',
    specs: {
      Wingspan: '1.20 m',
      'Max Takeoff Weight': '0.84 kg',
      Propulsion: 'Li-Po 3S',
      'Top Speed': '95 km/h',
      'Wing Loading': '18 N/m²',
    },
    highlights: ['Under 500 g structure', 'Balsa-fiberglass hybrid', 'Detachable gondola'],
    award: 'Technical Excellence — SAE Aerodesign West 2023',
  },
  {
    id: 'AX-5',
    name: 'AX-5 Stratos',
    category: 'Advanced Class',
    year: '2022',
    img: 'https://images.unsplash.com/photo-1482704157227-051f9cd78de8?w=700&h=460&fit=crop&auto=format',
    specs: {
      Wingspan: '3.60 m',
      'Max Takeoff Weight': '15.0 kg',
      Propulsion: 'Gas 4-stroke',
      'Top Speed': '140 km/h',
      'Wing Loading': '55 N/m²',
    },
    highlights: ['NACA 2412 airfoil', 'Autonomous payload release', 'Telemetry real-time'],
    award: 'Best Report — SAE Aerodesign 2022',
  },
  {
    id: 'AX-4',
    name: 'AX-4 Apex',
    category: 'Regular Class',
    year: '2021',
    img: 'https://images.unsplash.com/photo-1764836671873-5e2c4b777daf?w=700&h=460&fit=crop&auto=format',
    specs: {
      Wingspan: '2.60 m',
      'Max Takeoff Weight': '5.8 kg',
      Propulsion: 'Electric Brushless',
      'Top Speed': '100 km/h',
      'Wing Loading': '30 N/m²',
    },
    highlights: ['3D-printed ribs', 'Retractable landing gear', 'FPV system onboard'],
    award: 'Top 10 Nationally — SAE Aerodesign 2021',
  },
]

const STATS = [
  { value: '12+', label: 'Years of flight' },
  { value: '8', label: 'National podiums' },
  { value: '60+', label: 'Active members' },
  { value: '4', label: 'Aircraft classes' },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeAircraft, setActiveAircraft] = useState(0)
  const [formData, setFormData] = useState({ name: '', email: '', message: '', subject: 'sponsorship' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', email: '', message: '', subject: 'sponsorship' })
  }

  return (
    <div style={{ fontFamily: "'Barlow', sans-serif" }} className="bg-[#080c18] text-[#e2e8f2] min-h-screen">

      {/* ── HEADER ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(8,12,24,0.95)'
            : 'linear-gradient(180deg, rgba(8,12,24,0.85) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded flex items-center justify-center text-white font-black text-sm transition-colors"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                background: 'linear-gradient(135deg, #f56c21 0%, #d4510e 100%)',
                letterSpacing: '0.05em',
              }}
            >
              AX
            </div>
            <div>
              <div
                className="text-white font-bold text-lg leading-none tracking-wide"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                AERODESIGN
              </div>
              <div
                className="text-[10px] tracking-[0.25em] uppercase"
                style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
              >
                Engineering Team
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase transition-colors hover:text-[#f56c21]"
                style={{ color: '#a8bbd4', fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '0.15em' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2 text-sm font-bold tracking-widest uppercase transition-all hover:brightness-110 active:scale-95"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                background: 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)',
                color: '#fff',
                letterSpacing: '0.15em',
                borderRadius: '3px',
                boxShadow: '0 0 20px rgba(245,108,33,0.25)',
              }}
            >
              Join Us
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 transition-all"
              style={{ background: '#f56c21', transform: mobileOpen ? 'rotate(45deg) translate(3px, 3px)' : '' }}
            />
            <span
              className="block w-6 h-0.5 transition-all"
              style={{ background: '#f56c21', opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 transition-all"
              style={{ background: '#f56c21', transform: mobileOpen ? 'rotate(-45deg) translate(3px, -3px)' : '' }}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="md:hidden px-6 pb-6 flex flex-col gap-4"
            style={{ background: 'rgba(8,12,24,0.98)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium tracking-widest uppercase py-2 hover:text-[#f56c21] transition-colors"
                style={{ color: '#a8bbd4', fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '0.12em' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-5 py-2.5 text-sm font-bold tracking-widest uppercase text-center"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                background: 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)',
                color: '#fff',
                borderRadius: '3px',
              }}
            >
              Join Us
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617391845755-5684b409aa26?w=1800&h=1000&fit=crop&auto=format"
            alt="Competition aircraft on runway"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 40%' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(110deg, rgba(8,12,24,0.96) 0%, rgba(8,12,24,0.80) 45%, rgba(8,12,24,0.45) 100%)',
            }}
          />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full py-24">
          <div className="max-w-3xl">
            {/* Tag */}
            <div
              className="inline-flex items-center gap-2 mb-8 px-3 py-1.5"
              style={{
                border: '1px solid rgba(245,108,33,0.4)',
                borderRadius: '2px',
                background: 'rgba(245,108,33,0.08)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: '#f56c21', boxShadow: '0 0 6px #f56c21' }}
              />
              <span
                className="text-xs font-medium tracking-[0.2em] uppercase"
                style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
              >
                SAE Aerodesign Competition Team
              </span>
            </div>

            <h1
              className="font-black uppercase leading-none mb-6"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(3rem, 8vw, 6.5rem)',
                letterSpacing: '-0.01em',
                lineHeight: 0.92,
              }}
            >
              <span className="block text-white">Engineering</span>
              <span className="block text-white">the future of</span>
              <span
                className="block"
                style={{
                  WebkitTextStroke: '2px #f56c21',
                  color: 'transparent',
                }}
              >
                Flight.
              </span>
            </h1>

            <p
              className="text-lg mb-10 max-w-xl leading-relaxed"
              style={{ color: '#8fa5c0', fontWeight: 400 }}
            >
              We are a multidisciplinary university engineering team designing,
              building, and flying competition aircraft from scratch — pushing the
              limits of aerodynamics, structures, and systems integration.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#aircraft"
                className="px-8 py-3.5 font-bold text-sm tracking-widest uppercase transition-all hover:brightness-110 active:scale-95"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  background: 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)',
                  color: '#fff',
                  borderRadius: '3px',
                  letterSpacing: '0.15em',
                  boxShadow: '0 4px 24px rgba(245,108,33,0.35)',
                }}
              >
                Our Aircraft
              </a>
              <a
                href="#about"
                className="px-8 py-3.5 font-bold text-sm tracking-widest uppercase transition-all hover:border-[#f56c21] hover:text-[#f56c21]"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#a8bbd4',
                  borderRadius: '3px',
                  letterSpacing: '0.15em',
                }}
              >
                Meet the Team
              </a>
            </div>
          </div>

          {/* Stats bar */}
          <div
            className="absolute bottom-12 left-6 right-6 lg:left-12 lg:right-12 hidden lg:grid grid-cols-4 gap-px"
            style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '3px',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="px-8 py-5 flex flex-col gap-1"
                style={{ background: 'rgba(8,12,24,0.7)' }}
              >
                <span
                  className="font-black text-3xl"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#f56c21' }}
                >
                  {s.value}
                </span>
                <span
                  className="text-xs tracking-[0.18em] uppercase"
                  style={{ color: '#6b7f99', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-12 hidden lg:flex flex-col items-center gap-2">
          <div
            className="w-px h-14 animate-pulse"
            style={{ background: 'linear-gradient(180deg, rgba(245,108,33,0.6) 0%, transparent 100%)' }}
          />
          <span
            className="text-[10px] tracking-[0.2em] uppercase rotate-90 origin-center"
            style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
          >
            scroll
          </span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <div
                className="text-xs tracking-[0.25em] uppercase mb-4 font-medium"
                style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
              >
                01 — About Us
              </div>
              <h2
                className="font-black uppercase leading-none mb-8"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  color: '#fff',
                  letterSpacing: '-0.01em',
                }}
              >
                Built by students.<br />
                <span style={{ color: '#f56c21' }}>Tested in the sky.</span>
              </h2>
              <p className="text-base mb-6 leading-relaxed" style={{ color: '#8fa5c0' }}>
                Founded in 2012, our Aerodesign team brings together students from
                Mechanical, Electrical, and Aerospace Engineering to compete in the SAE
                Aerodesign Challenge — one of the most prestigious student engineering
                competitions in the world.
              </p>
              <p className="text-base mb-10 leading-relaxed" style={{ color: '#8fa5c0' }}>
                Every aircraft we build is engineered from the ground up: aerodynamic
                analysis with XFLR5 and OpenVSP, structural FEA in Ansys, and flight
                systems designed in-house. We don't just compete — we innovate.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Structures & Composites', icon: '◈' },
                  { label: 'Aerodynamics & CFD', icon: '◈' },
                  { label: 'Avionics & Controls', icon: '◈' },
                  { label: 'Manufacturing & Fabrication', icon: '◈' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 p-4"
                    style={{
                      background: 'rgba(13,21,40,0.8)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '3px',
                    }}
                  >
                    <span className="text-[#f56c21] text-xs mt-0.5">{item.icon}</span>
                    <span
                      className="text-sm font-semibold tracking-wide"
                      style={{ color: '#c8d8ec', fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '0.05em' }}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div className="relative">
              <div
                className="absolute -left-4 -top-4 w-full h-full"
                style={{ border: '1px solid rgba(245,108,33,0.15)', borderRadius: '3px' }}
              />
              <div className="relative overflow-hidden" style={{ borderRadius: '3px' }}>
                <img
                  src="https://images.unsplash.com/photo-1650737221158-5a785e39af06?w=800&h=580&fit=crop&auto=format"
                  alt="Team member working on competition aircraft"
                  className="w-full h-auto block object-cover"
                  style={{ aspectRatio: '4/3' }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 50%, rgba(8,12,24,0.7) 100%)',
                  }}
                />
                <div
                  className="absolute bottom-5 left-5 right-5 flex items-center gap-3 px-4 py-3"
                  style={{
                    background: 'rgba(8,12,24,0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(245,108,33,0.2)',
                    borderRadius: '2px',
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: '#f56c21', boxShadow: '0 0 8px #f56c21' }}
                  />
                  <span
                    className="text-xs tracking-widest uppercase font-medium"
                    style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Active Season 2024 — Competition Ready
                  </span>
                </div>
              </div>

              {/* Accent badge */}
              <div
                className="absolute -right-5 top-10 px-3 py-4 flex flex-col items-center gap-1"
                style={{
                  background: 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)',
                  borderRadius: '2px',
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  boxShadow: '0 8px 24px rgba(245,108,33,0.4)',
                }}
              >
                <span
                  className="text-xs font-black tracking-[0.2em] text-white uppercase"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Est. 2012
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AIRCRAFT / PROJECTS ── */}
      <section id="aircraft" style={{ background: '#080c18' }} className="py-28">
        <div
          className="max-w-7xl mx-auto px-6 lg:px-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <div
                className="text-xs tracking-[0.25em] uppercase mb-4 font-medium"
                style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
              >
                02 — Our Aircraft
              </div>
              <h2
                className="font-black uppercase leading-none"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  color: '#fff',
                  letterSpacing: '-0.01em',
                }}
              >
                Competition Fleet
              </h2>
            </div>
            <p className="text-sm max-w-sm leading-relaxed" style={{ color: '#6b7f99' }}>
              Each aircraft is purpose-built for its competition category,
              with complete aerodynamic, structural, and systems documentation.
            </p>
          </div>

          {/* Tab selectors */}
          <div
            className="flex gap-px mb-10 overflow-x-auto pb-1"
            style={{ scrollbarWidth: 'none' }}
          >
            {AIRCRAFT.map((ac, i) => (
              <button
                key={ac.id}
                onClick={() => setActiveAircraft(i)}
                className="flex-shrink-0 px-6 py-3 text-sm font-bold tracking-wider uppercase transition-all"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: '0.1em',
                  background: activeAircraft === i
                    ? 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)'
                    : 'rgba(13,21,40,0.8)',
                  color: activeAircraft === i ? '#fff' : '#6b7f99',
                  border: activeAircraft === i
                    ? 'none'
                    : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '2px',
                }}
              >
                {ac.id}
              </button>
            ))}
          </div>

          {/* Featured aircraft */}
          <div
            className="grid lg:grid-cols-2 gap-px mb-12"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            {/* Image */}
            <div className="relative overflow-hidden" style={{ minHeight: '380px', background: '#0d1528' }}>
              <img
                key={AIRCRAFT[activeAircraft].img}
                src={AIRCRAFT[activeAircraft].img}
                alt={AIRCRAFT[activeAircraft].name}
                className="w-full h-full object-cover transition-opacity duration-500"
                style={{ position: 'absolute', inset: 0 }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(8,12,24,0.7) 0%, transparent 60%)',
                }}
              />
              <div className="absolute top-5 left-5">
                <div
                  className="px-3 py-1 text-xs font-medium tracking-widest uppercase"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background: 'rgba(8,12,24,0.75)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(245,108,33,0.3)',
                    color: '#f56c21',
                    borderRadius: '2px',
                  }}
                >
                  {AIRCRAFT[activeAircraft].category}
                </div>
              </div>
              <div className="absolute bottom-5 left-5">
                <div
                  className="text-xs tracking-widest uppercase font-medium mb-1"
                  style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {AIRCRAFT[activeAircraft].year} Season
                </div>
                <div
                  className="font-black uppercase text-3xl text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {AIRCRAFT[activeAircraft].name}
                </div>
              </div>
            </div>

            {/* Specs */}
            <div className="p-8 flex flex-col gap-6" style={{ background: '#0d1528' }}>
              <div>
                <div
                  className="text-xs tracking-[0.2em] uppercase mb-4 font-medium"
                  style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Technical Specifications
                </div>
                <div className="flex flex-col divide-y" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  {Object.entries(AIRCRAFT[activeAircraft].specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between items-center py-3">
                      <span className="text-sm" style={{ color: '#6b7f99' }}>{k}</span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: '#e2e8f2', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div
                  className="text-xs tracking-[0.2em] uppercase mb-3 font-medium"
                  style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Key Features
                </div>
                <div className="flex flex-col gap-2">
                  {AIRCRAFT[activeAircraft].highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#f56c21' }} />
                      <span className="text-sm" style={{ color: '#8fa5c0' }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-auto px-4 py-3 flex items-start gap-3"
                style={{
                  background: 'rgba(245,108,33,0.08)',
                  border: '1px solid rgba(245,108,33,0.2)',
                  borderRadius: '2px',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#f56c21"/>
                </svg>
                <span
                  className="text-xs font-medium leading-relaxed"
                  style={{ color: '#c88a60' }}
                >
                  {AIRCRAFT[activeAircraft].award}
                </span>
              </div>
            </div>
          </div>

          {/* All aircraft grid thumbnails */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {AIRCRAFT.map((ac, i) => (
              <button
                key={ac.id}
                onClick={() => setActiveAircraft(i)}
                className="relative overflow-hidden group transition-all"
                style={{
                  aspectRatio: '16/9',
                  background: '#0d1528',
                  border: activeAircraft === i ? '2px solid #f56c21' : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '3px',
                  outline: 'none',
                }}
              >
                <img
                  src={ac.img}
                  alt={ac.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: activeAircraft === i
                      ? 'rgba(245,108,33,0.12)'
                      : 'rgba(8,12,24,0.5)',
                  }}
                />
                <div className="absolute bottom-2 left-2">
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
                  >
                    {ac.id}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / FOOTER ── */}
      <section id="contact" className="py-28" style={{ background: '#050810' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div
              className="text-xs tracking-[0.25em] uppercase mb-4 font-medium"
              style={{ color: '#f56c21', fontFamily: "'JetBrains Mono', monospace" }}
            >
              03 — Get in Touch
            </div>
            <h2
              className="font-black uppercase"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                color: '#fff',
                letterSpacing: '-0.01em',
              }}
            >
              Join the mission
            </h2>
            <p className="text-base mt-4 max-w-md mx-auto" style={{ color: '#6b7f99' }}>
              Whether you're a prospective member, sponsor, or partner — we want to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div
                className="p-8"
                style={{
                  background: '#0d1528',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '3px',
                }}
              >
                {submitted ? (
                  <div className="flex flex-col items-center justify-center gap-4 py-16">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(245,108,33,0.15)', border: '2px solid rgba(245,108,33,0.4)' }}
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="#f56c21" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div
                      className="text-xl font-bold uppercase"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#fff' }}
                    >
                      Message Sent!
                    </div>
                    <p className="text-sm text-center" style={{ color: '#6b7f99' }}>
                      We'll get back to you within 48 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="text-xs tracking-[0.15em] uppercase"
                          style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          Full Name
                        </label>
                        <input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Maria Oliveira"
                          className="w-full px-4 py-3 text-sm outline-none transition-colors"
                          style={{
                            background: 'rgba(8,12,24,0.6)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '2px',
                            color: '#e2e8f2',
                          }}
                          onFocus={(e) => (e.target.style.borderColor = 'rgba(245,108,33,0.5)')}
                          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          className="text-xs tracking-[0.15em] uppercase"
                          style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="maria@university.edu"
                          className="w-full px-4 py-3 text-sm outline-none transition-colors"
                          style={{
                            background: 'rgba(8,12,24,0.6)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '2px',
                            color: '#e2e8f2',
                          }}
                          onFocus={(e) => (e.target.style.borderColor = 'rgba(245,108,33,0.5)')}
                          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs tracking-[0.15em] uppercase"
                        style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 text-sm outline-none transition-colors appearance-none"
                        style={{
                          background: 'rgba(8,12,24,0.6)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '2px',
                          color: '#e2e8f2',
                        }}
                      >
                        <option value="sponsorship">Sponsorship Inquiry</option>
                        <option value="join">Joining the Team</option>
                        <option value="media">Media & Press</option>
                        <option value="partnership">Academic Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs tracking-[0.15em] uppercase"
                        style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about yourself or your organization..."
                        className="w-full px-4 py-3 text-sm outline-none transition-colors resize-none"
                        style={{
                          background: 'rgba(8,12,24,0.6)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '2px',
                          color: '#e2e8f2',
                        }}
                        onFocus={(e) => (e.target.style.borderColor = 'rgba(245,108,33,0.5)')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 font-bold text-sm tracking-widest uppercase transition-all hover:brightness-110 active:scale-[0.99]"
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        background: 'linear-gradient(135deg, #f56c21 0%, #c4500f 100%)',
                        color: '#fff',
                        borderRadius: '2px',
                        letterSpacing: '0.18em',
                        boxShadow: '0 4px 20px rgba(245,108,33,0.3)',
                      }}
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Side info + map placeholder */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Info cards */}
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" stroke="#f56c21" strokeWidth="1.8" strokeLinecap="round"/>
                      <circle cx="12" cy="10" r="3" stroke="#f56c21" strokeWidth="1.8"/>
                    </svg>
                  ),
                  label: 'Location',
                  value: 'Engineering Building, Block D\nUniversidade Federal — Campus Sul',
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#f56c21" strokeWidth="1.8" strokeLinecap="round"/>
                      <path d="M22 6l-10 7L2 6" stroke="#f56c21" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'Email',
                  value: 'contato@aerodesignteam.edu.br',
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#f56c21" strokeWidth="1.8"/>
                      <path d="M12 6v6l4 2" stroke="#f56c21" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'Meetings',
                  value: 'Tuesdays & Thursdays\n7 PM — Lab 204, Engenharia',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-5"
                  style={{
                    background: '#0d1528',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '3px',
                  }}
                >
                  <div
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(245,108,33,0.1)', borderRadius: '2px' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs tracking-[0.15em] uppercase mb-1"
                      style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.label}
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#8fa5c0' }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div
                className="flex-1 min-h-40 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: '#0a1020',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '3px',
                  minHeight: '160px',
                }}
              >
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                />
                <div className="relative flex flex-col items-center gap-2 text-center px-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{ background: 'rgba(245,108,33,0.15)', borderRadius: '50%' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" stroke="#f56c21" strokeWidth="1.8"/>
                      <circle cx="12" cy="10" r="3" stroke="#f56c21" strokeWidth="1.8"/>
                    </svg>
                  </div>
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#4a5e78', fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Google Maps — Campus Location
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── FOOTER BAR ── */}
          <div
            className="mt-20 pt-10 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Uni logo placeholder */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded flex items-center justify-center text-xs font-black"
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  color: '#4a5e78',
                  letterSpacing: '0.05em',
                }}
              >
                UNI
              </div>
              <div>
                <div
                  className="text-sm font-bold tracking-wide text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  Aerodesign Engineering Team
                </div>
                <div className="text-xs" style={{ color: '#4a5e78' }}>
                  Universidade Federal — Department of Engineering
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {[
                {
                  label: 'Instagram',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/>
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.8"/>
                    </svg>
                  ),
                },
                {
                  label: 'YouTube',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" stroke="currentColor" strokeWidth="1.8"/>
                      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'GitHub',
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center transition-all hover:text-[#f56c21] hover:border-[#f56c21]"
                  style={{
                    color: '#4a5e78',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '2px',
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className="text-xs" style={{ color: '#2e3f56' }}>
              © 2024 Aerodesign Engineering Team. All rights reserved.
            </p>
          </div>
        </div>
      </section>

      {/* ── FLOATING WHATSAPP BUTTON ── */}
      <a
        href="https://wa.me/5500000000000?text=Hello!%20I%27m%20interested%20in%20the%20Aerodesign%20team."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 flex items-center gap-3 group"
        style={{
          filter: 'drop-shadow(0 8px 24px rgba(37,211,102,0.45))',
        }}
      >
        <div
          className="overflow-hidden max-w-0 group-hover:max-w-[200px] transition-all duration-300 flex-shrink-0"
        >
          <div
            className="px-4 py-2.5 text-xs font-bold tracking-widest uppercase whitespace-nowrap mr-2"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              background: 'rgba(8,12,24,0.95)',
              border: '1px solid rgba(37,211,102,0.3)',
              color: '#25d366',
              borderRadius: '3px',
              letterSpacing: '0.15em',
            }}
          >
            Chat on WhatsApp
          </div>
        </div>
        <div
          className="w-14 h-14 flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 active:scale-95"
          style={{
            background: '#25d366',
            borderRadius: '50%',
            boxShadow: '0 0 0 0 rgba(37,211,102,0.4)',
            animation: 'pulse-wa 2s infinite',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M11.99 2C6.476 2 2 6.476 2 11.99c0 1.949.538 3.764 1.472 5.32L2 22l4.81-1.452A9.934 9.934 0 0011.99 22C17.514 22 22 17.514 22 11.99 22 6.476 17.514 2 11.99 2zm0 17.883a7.939 7.939 0 01-4.073-1.124l-.291-.173-3.022.913.928-2.95-.19-.303a7.945 7.945 0 01-1.219-4.246C4.123 7.59 7.59 4.123 11.99 4.123c2.128 0 4.126.829 5.63 2.334A7.917 7.917 0 0119.857 12c0 4.4-3.467 7.883-7.867 7.883z"/>
          </svg>
        </div>
      </a>

      <style>{`
        @keyframes pulse-wa {
          0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.4); }
          70% { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
          100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
        }
        input::placeholder, textarea::placeholder {
          color: #2e3f56;
        }
      `}</style>
    </div>
  )
}
