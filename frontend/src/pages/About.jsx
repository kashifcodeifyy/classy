import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Award, Users, Star, CheckCircle, ArrowRight } from 'lucide-react'

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return inView
}

function AnimSection({ children, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}>
      {children}
    </div>
  )
}

const TEAM_FEATURES = [
  'Minimum 5 years of professional driving experience',
  'Comprehensive background checks & drug testing',
  'Formal attire and impeccable presentation standards',
  'Advanced customer service and hospitality training',
  'Certified defensive driving qualification',
  'Fluent in English; multilingual options available',
]

export default function About() {
  return (
    <div className="bg-black pt-24">
      {/* ── PAGE HERO ── */}
      <section
        className="relative py-28 px-6 flex items-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1553444836-bc6c8d340d56?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold opacity-50" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold opacity-50" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="section-label mb-3">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            About <span className="text-gold-gradient italic">Classy Limo</span>
          </h1>
          <div style={{ width: 80, height: 2, background: 'linear-gradient(90deg, #D4AF37, #B8960C)', marginTop: 16 }} />
        </div>
      </section>

      {/* ── STORY SECTION ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimSection>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80"
                  alt="Luxury Limousine"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-gold p-8 hidden md:block">
                  <div className="text-black text-center">
                    <div className="font-display text-4xl font-bold">15+</div>
                    <div className="font-sans text-xs uppercase tracking-widest font-semibold mt-1">Years of Service</div>
                  </div>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 border border-gold/30 hidden md:block" />
              </div>
            </AnimSection>

            <AnimSection>
              <p className="section-label mb-4">Who We Are</p>
              <h2 className="font-display text-4xl text-white mb-6">
                A Legacy of <span className="text-gold-gradient italic">Luxury</span> & Precision
              </h2>
              <div style={{ width: 80, height: 2, background: 'linear-gradient(90deg, #D4AF37, #B8960C)', marginBottom: 24 }} />
              <p className="text-zinc-400 font-sans leading-relaxed mb-5">
                Founded over 15 years ago, Classy Limousine Buses was born from a singular vision: to redefine luxury ground transportation by combining exceptional vehicles with world-class hospitality.
              </p>
              <p className="text-zinc-400 font-sans leading-relaxed mb-8">
                From intimate executive transfers to grand wedding processions and vibrant party celebrations, we have curated every detail of our service to ensure your experience is nothing short of extraordinary.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Shield, label: 'Fully Insured' },
                  { icon: Award, label: 'Award Winning' },
                  { icon: Users, label: '5,000+ Clients' },
                  { icon: Star, label: '5-Star Rated' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 p-4 border border-zinc-800 hover:border-gold/30 transition-colors">
                    <Icon size={20} className="text-gold shrink-0" />
                    <span className="text-white font-sans text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-gold">
                Book a Ride <ArrowRight size={16} />
              </Link>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-24 px-6 bg-charcoal border-y border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <AnimSection className="text-center mb-16">
            <p className="section-label mb-3">Our Mission</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              Driven by <span className="text-gold-gradient italic">Excellence</span>
            </h2>
            <div className="gold-divider mt-4" />
          </AnimSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Our Mission',
                text: 'To deliver an unparalleled luxury transportation experience that exceeds expectations through meticulous attention to detail, exceptional service, and the finest fleet.',
                icon: '🎯',
              },
              {
                title: 'Our Vision',
                text: 'To be the most trusted and recognized luxury transportation brand, synonymous with elegance, reliability, and first-class service across every journey.',
                icon: '✨',
              },
              {
                title: 'Our Values',
                text: 'Integrity, punctuality, professionalism, and genuine care for every client form the foundation of every decision we make and every ride we provide.',
                icon: '⚖️',
              },
            ].map((item) => (
              <AnimSection key={item.title}>
                <div className="luxury-card bg-black p-8 h-full text-center">
                  <div className="text-4xl mb-5">{item.icon}</div>
                  <h3 className="font-serif text-xl text-white mb-4">{item.title}</h3>
                  <p className="text-zinc-400 text-sm font-sans leading-relaxed">{item.text}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAUFFEURS ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimSection>
              <p className="section-label mb-4">Our Chauffeurs</p>
              <h2 className="font-display text-4xl text-white mb-6">
                Professionals Who <span className="text-gold-gradient italic">Care</span>
              </h2>
              <div style={{ width: 80, height: 2, background: 'linear-gradient(90deg, #D4AF37, #B8960C)', marginBottom: 24 }} />
              <p className="text-zinc-400 font-sans leading-relaxed mb-8">
                Our chauffeurs are not merely drivers — they are hospitality professionals, trained to the highest standards to ensure your comfort, safety, and satisfaction throughout every journey.
              </p>
              <ul className="space-y-3">
                {TEAM_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-zinc-300 text-sm font-sans">
                    <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </AnimSection>

            <AnimSection>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="Professional Chauffeur"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="bg-black/80 border border-gold/20 p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gold/20 border border-gold/30 flex items-center justify-center">
                        <Shield size={18} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-white font-sans font-semibold text-sm">Elite Chauffeur Program</p>
                        <p className="text-zinc-400 text-xs">All staff certified, vetted & trained</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="py-20 px-6 bg-charcoal border-t border-zinc-800">
        <AnimSection className="max-w-4xl mx-auto text-center">
          <p className="section-label mb-4">Experience the Difference</p>
          <h2 className="font-display text-4xl text-white mb-6">
            Ready to Travel in <span className="text-gold-gradient italic">True Luxury?</span>
          </h2>
          <p className="text-zinc-400 font-sans mb-8 max-w-xl mx-auto">
            Book your reservation today and experience first-hand why thousands of clients choose Classy Limousine Buses for every occasion.
          </p>
          <Link to="/contact" className="btn-gold">
            Reserve Now <ArrowRight size={16} />
          </Link>
        </AnimSection>
      </section>
    </div>
  )
}
