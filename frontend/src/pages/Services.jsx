import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, CheckCircle, ArrowRight, Star } from 'lucide-react'

function useInView(ref, threshold = 0.1) {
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

const SERVICES = [
  {
    id: 'limo-bus',
    name: 'Limousine Bus',
    tagline: 'The Premier Group Experience',
    capacity: '20 – 40 Passengers',
    img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&q=85',
    desc: 'Our flagship Limousine Buses deliver the perfect fusion of luxury and capacity. Ideal for weddings, prom nights, corporate events, and milestone celebrations, these vehicles feature opulent interiors that transform every mile into a cherished memory.',
    features: [
      'Plush leather seating throughout',
      'Professional LED ambient lighting',
      'Premium Bluetooth sound system',
      'Complimentary mini bar setup',
      'Climate control for all zones',
      'Tinted privacy windows',
      'USB charging for all passengers',
      'Professional uniformed chauffeur',
    ],
    occasions: ['Weddings', 'Prom Nights', 'Corporate Events', 'Birthdays', 'Airport Transfers'],
    badge: 'Most Popular',
    badgeColor: 'bg-gold text-black',
  },
  {
    id: 'executive-sedan',
    name: 'Executive Sedan',
    tagline: 'Refined Corporate Travel',
    capacity: '1 – 4 Passengers',
    img: 'https://images.unsplash.com/photo-1563720223523-55b6b3d45c08?w=900&q=85',
    desc: 'Understated elegance for the discerning executive. Our Executive Sedans provide discreet, punctual, and impeccably professional service for corporate transfers, VIP transportation, and private travel where first impressions matter most.',
    features: [
      'Premium leather heated/cooled seating',
      'Complimentary Wi-Fi connectivity',
      'Chilled water & refreshments',
      'In-car phone chargers & adapters',
      'Noise-insulated cabin',
      'Flight tracking for airport pickups',
      'Meet & greet service available',
      'Privacy partition available',
    ],
    occasions: ['Corporate Transfers', 'Airport Pickups', 'Business Meetings', 'VIP Transport'],
    badge: 'Business Class',
    badgeColor: 'bg-zinc-700 text-white',
  },
  {
    id: 'party-bus',
    name: 'Party Bus',
    tagline: 'The Ultimate Mobile Celebration',
    capacity: '30 – 65 Passengers',
    img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=85',
    desc: 'Take your celebration to the next level aboard our spectacular Party Buses. Designed to be the life of the party, these vehicles feature a full dance floor, professional sound system, and mesmerizing lighting effects that ensure the night begins before you even arrive.',
    features: [
      'Full hardwood dance floor',
      'Professional DJ sound system',
      'Color-changing LED light show',
      'Wrap-around VIP seating',
      'Full bar and ice setup',
      'Stripper pole (upon request)',
      'Multiple flat-screen TVs',
      'Bluetooth connectivity',
    ],
    occasions: ['Bachelorette Parties', 'Sweet 16', 'Club Nights', 'Birthdays', 'Graduations'],
    badge: 'Party Ready',
    badgeColor: 'bg-purple-800 text-white',
  },
  {
    id: 'wedding',
    name: 'Wedding Package',
    tagline: 'Your Perfect Day Deserves Perfection',
    capacity: 'Custom Fleet Options',
    img: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=900&q=85',
    desc: 'Your wedding day deserves nothing less than perfection. Our dedicated Wedding Packages include elegant decorations, red carpet service, and a coordinated fleet experience to ensure every moment of your most special day is as magical as you dreamed.',
    features: [
      'Custom floral & ribbon décor',
      'Red carpet arrival & departure',
      'Complimentary champagne toast',
      'Bridal party coordination',
      'Multiple vehicle fleet options',
      'Professional photography backdrop',
      'Dedicated wedding coordinator',
      'Emergency assistance on call',
    ],
    occasions: ['Bridal Party', 'Ceremony Transport', 'Reception Arrival', 'Honeymoon Getaway'],
    badge: 'Signature',
    badgeColor: 'bg-rose-900 text-rose-100',
  },
]

const OCCASIONS = [
  { name: 'Weddings', emoji: '💍' },
  { name: 'Prom / Grad', emoji: '🎓' },
  { name: 'Birthdays', emoji: '🎂' },
  { name: 'Bachelorette', emoji: '🥂' },
  { name: 'Airport', emoji: '✈️' },
  { name: 'Corporate', emoji: '💼' },
  { name: 'Night Out', emoji: '🌃' },
  { name: 'Concerts', emoji: '🎵' },
]

export default function Services() {
  return (
    <div className="bg-black pt-24">
      {/* ── PAGE HERO ── */}
      <section
        className="relative py-28 px-6 flex items-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold opacity-50" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold opacity-50" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="section-label mb-3">Premium Fleet</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-gold-gradient italic">Services</span>
          </h1>
          <div style={{ width: 80, height: 2, background: 'linear-gradient(90deg, #D4AF37, #B8960C)', marginTop: 16 }} />
        </div>
      </section>

      {/* ── OCCASIONS STRIP ── */}
      <section className="py-10 px-6 bg-charcoal border-b border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {OCCASIONS.map((occ) => (
              <div key={occ.name} className="flex items-center gap-2 px-4 py-2 border border-zinc-700 hover:border-gold/50 transition-colors cursor-default">
                <span>{occ.emoji}</span>
                <span className="text-zinc-300 text-xs font-sans uppercase tracking-widest">{occ.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {SERVICES.map((service, i) => (
            <AnimSection key={service.id}>
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative group ${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
                  <div className="overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.name}
                      className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <span className={`absolute top-5 left-5 ${service.badgeColor} text-xs font-sans font-bold tracking-widest uppercase px-3 py-1.5`}>
                    {service.badge}
                  </span>
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 bg-black/70 border border-gold/20 px-3 py-2">
                    <Users size={14} className="text-gold" />
                    <span className="text-white text-xs font-sans">{service.capacity}</span>
                  </div>
                  <div className={`absolute -bottom-3 ${i % 2 !== 0 ? '-left-3' : '-right-3'} w-16 h-16 border border-gold/20 hidden md:block`} />
                </div>

                {/* Content */}
                <div className={i % 2 !== 0 ? 'lg:col-start-1' : ''}>
                  <p className="section-label mb-3">{service.tagline}</p>
                  <h2 className="font-display text-4xl text-white mb-3">{service.name}</h2>
                  <div style={{ width: 60, height: 2, background: 'linear-gradient(90deg, #D4AF37, #B8960C)', marginBottom: 20 }} />
                  <p className="text-zinc-400 font-sans leading-relaxed mb-6">{service.desc}</p>

                  <div className="mb-6">
                    <h4 className="text-xs text-zinc-500 uppercase tracking-widest font-sans mb-3">Onboard Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2 text-zinc-300 text-xs font-sans">
                          <CheckCircle size={13} className="text-gold mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xs text-zinc-500 uppercase tracking-widest font-sans mb-3">Perfect For</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.occasions.map((occ) => (
                        <span key={occ} className="text-gold text-xs font-sans border border-gold/30 px-3 py-1">
                          {occ}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact" className="btn-gold">
                    Book This Service <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-charcoal border-t border-zinc-800">
        <AnimSection className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-6">
            {Array(5).fill(0).map((_, i) => <Star key={i} size={20} className="text-gold fill-gold" />)}
          </div>
          <p className="section-label mb-4">Start Your Journey</p>
          <h2 className="font-display text-4xl text-white mb-6">
            Not Sure Which Service? <span className="text-gold-gradient italic">Ask Us!</span>
          </h2>
          <p className="text-zinc-400 font-sans mb-8 max-w-xl mx-auto">
            Our reservations team is here to help you select the perfect vehicle and package for your unique occasion. Contact us for a free, personalized consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold">Get a Free Quote</Link>
            <a href="tel:+18005551234" className="btn-outline-gold">Call Our Team</a>
          </div>
        </AnimSection>
      </section>
    </div>
  )
}
