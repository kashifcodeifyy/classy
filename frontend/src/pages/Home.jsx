import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Star,
  Shield,
  Clock,
  Award,
  Users,
  Phone,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import InquiryForm from "../components/InquiryForm";

const FLEET = [
  {
    name: "Luxury Limousine Bus",
    capacity: "Up to 40 Passengers",
    desc: "Opulent interiors with LED lighting, premium sound system, and plush seating for unforgettable group travel.",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
    tag: "Most Popular",
  },
  {
    name: "Executive Sedan",
    capacity: "Up to 4 Passengers",
    desc: "Discreet, refined executive transport with leather interiors and professional chauffeur service.",
    img: "https://images.unsplash.com/photo-1563720223523-55b6b3d45c08?w=800&q=80",
    tag: "Business Class",
  },
  {
    name: "Party Bus",
    capacity: "Up to 65 Passengers",
    desc: "The ultimate celebration on wheels. Dance floor, bar setup, state-of-the-art sound, and brilliant lighting.",
    img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
    tag: "Party Ready",
  },
];

const STATS = [
  { value: "15+", label: "Years of Excellence" },
  { value: "5,000+", label: "Happy Clients" },
  { value: "99%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Always Available" },
];

const WHY_CHOOSE = [
  {
    icon: Shield,
    title: "Fully Insured & Licensed",
    desc: "All vehicles and chauffeurs are fully insured, licensed, and background-checked for your peace of mind.",
  },
  {
    icon: Clock,
    title: "Always On Time",
    desc: "We pride ourselves on punctuality. Your schedule is our priority, guaranteed every single ride.",
  },
  {
    icon: Award,
    title: "Award-Winning Service",
    desc: "Recognized as the top luxury transportation provider with consistent 5-star reviews from our valued clients.",
  },
  {
    icon: Users,
    title: "Professional Chauffeurs",
    desc: "Our uniformed chauffeurs are trained, courteous, and dedicated to delivering a premium experience.",
  },
];

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function AnimSection({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [heroIdx, setHeroIdx] = useState(0);
  const heroImages = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1600&q=85",
    "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=1600&q=85",
    "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=1600&q=85",
  ];

  useEffect(() => {
    const t = setInterval(
      () => setHeroIdx((i) => (i + 1) % heroImages.length),
      5000
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-black">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {heroImages.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${src})`,
              opacity: i === heroIdx ? 1 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 hero-overlay" />

        {/* Gold corner accents */}
        <div className="absolute top-24 left-8 w-16 h-16 border-t border-l border-gold opacity-40" />
        <div className="absolute top-24 right-8 w-16 h-16 border-t border-r border-gold opacity-40" />
        <div className="absolute bottom-12 left-8 w-16 h-16 border-b border-l border-gold opacity-40" />
        <div className="absolute bottom-12 right-8 w-16 h-16 border-b border-r border-gold opacity-40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16 w-full">
          <div className="max-w-3xl">
            <p className="section-label mb-5 animate-fade-in">
              Premium Luxury Transportation
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] text-white mb-6 animate-slide-up">
              Arrive in{" "}
              <span className="text-gold-gradient italic">Absolute</span>
              <br />
              Style & Comfort
            </h1>
            <div
              className="gold-divider mb-6 ml-0"
              style={{ margin: 0, width: 80, height: 2 }}
            />
            <p className="text-zinc-300 text-lg font-sans font-light leading-relaxed mb-10 max-w-xl">
              From intimate executive transfers to grand celebrations — Classy
              Limousine Buses delivers unrivaled luxury on every journey.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-gold text-sm">
                Request a Quote <ChevronRight size={16} />
              </Link>
              <Link to="/services" className="btn-outline-gold text-sm">
                Explore Fleet <ArrowRight size={16} />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                "Licensed & Insured",
                "24/7 Service",
                "Professional Chauffeurs",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 text-zinc-400 text-xs font-sans tracking-wider"
                >
                  <CheckCircle size={14} className="text-gold" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`transition-all duration-300 ${
                i === heroIdx ? "w-8 h-1 bg-gold" : "w-2 h-1 bg-zinc-600"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-charcoal border-y border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl font-bold text-gold-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-zinc-400 text-xs uppercase tracking-widest font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FLEET PREVIEW ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection className="text-center mb-16">
            <p className="section-label mb-3">Our Premium Fleet</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              Vehicles Fit for{" "}
              <span className="text-gold-gradient italic">Royalty</span>
            </h2>
            <div className="gold-divider mt-4" />
          </AnimSection>

          <div className="grid md:grid-cols-3 gap-6">
            {FLEET.map((vehicle, i) => (
              <AnimSection key={vehicle.name} className={`delay-${i * 100}`}>
                <div className="luxury-card group bg-charcoal overflow-hidden">
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={vehicle.img}
                      alt={vehicle.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    <span className="absolute top-4 right-4 bg-gold text-black text-[10px] font-sans font-bold tracking-widest uppercase px-3 py-1">
                      {vehicle.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-serif text-xl text-white">
                        {vehicle.name}
                      </h3>
                      <span className="text-gold text-xs font-sans tracking-wider border border-gold/30 px-2 py-0.5">
                        {vehicle.capacity}
                      </span>
                    </div>
                    <p className="text-zinc-400 text-sm font-sans leading-relaxed mb-5">
                      {vehicle.desc}
                    </p>
                    <Link
                      to="/contact"
                      className="btn-outline-gold text-xs py-2 px-5 w-full justify-center"
                    >
                      Book This Vehicle
                    </Link>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-gold">
              View Full Fleet <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-24 px-6 bg-charcoal border-y border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <AnimSection className="text-center mb-16">
            <p className="section-label mb-3">Why Choose Classy</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              The Standard of{" "}
              <span className="text-gold-gradient italic">Excellence</span>
            </h2>
            <div className="gold-divider mt-4" />
          </AnimSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <AnimSection key={item.title}>
                <div className="luxury-card bg-black p-8 text-center h-full">
                  <div className="w-14 h-14 border border-gold/30 flex items-center justify-center mx-auto mb-5">
                    <item.icon size={24} className="text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection className="text-center mb-16">
            <p className="section-label mb-3">Client Reviews</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              What Our Clients{" "}
              <span className="text-gold-gradient italic">Say</span>
            </h2>
            <div className="gold-divider mt-4" />
          </AnimSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Victoria R.",
                event: "Wedding",
                text: "Absolutely flawless service from start to finish. The limo bus was immaculate and our chauffeur was incredibly professional. Made our wedding day even more magical.",
              },
              {
                name: "Marcus T.",
                event: "Corporate Event",
                text: "Used Classy for our executive team airport transfers. Every single pickup was on time, vehicles pristine. The team was thoroughly impressed. Our go-to for corporate travel.",
              },
              {
                name: "Sophia K.",
                event: "Prom Night",
                text: "My daughter's prom night was unforgettable thanks to Classy. The party bus was stunning and the staff went above and beyond. Worth every penny!",
              },
            ].map((rev) => (
              <AnimSection key={rev.name}>
                <div className="luxury-card bg-charcoal p-8 flex flex-col h-full">
                  <div className="flex gap-1 mb-4">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="text-gold fill-gold"
                        />
                      ))}
                  </div>
                  <p className="text-zinc-300 text-sm font-sans leading-relaxed italic flex-1 mb-6">
                    "{rev.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                    <div className="w-10 h-10 bg-gold/20 border border-gold/30 flex items-center justify-center">
                      <span className="text-gold font-serif font-bold">
                        {rev.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-sans text-sm font-semibold">
                        {rev.name}
                      </p>
                      <p className="text-zinc-500 text-xs">{rev.event}</p>
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK QUOTE SECTION ── */}
      <section className="py-24 px-6 bg-charcoal border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimSection>
              <p className="section-label mb-4">Get in Touch</p>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
                Reserve Your{" "}
                <span className="text-gold-gradient italic">Luxury Ride</span>
              </h2>
              <div
                className="gold-divider mb-8 ml-0"
                style={{
                  margin: 0,
                  width: 80,
                  height: 2,
                  background: "linear-gradient(90deg, #D4AF37, #B8960C)",
                }}
              />
              <p className="text-zinc-400 font-sans leading-relaxed mb-8">
                Complete the form and our reservations team will craft a
                personalized quote for your event within 24 hours.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    label: "Call Us Directly",
                    value: "+1 (647) 500-9319",
                    href: "tel:+16475009319",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 p-4 border border-zinc-800 hover:border-gold/40 transition-colors group"
                  >
                    <div className="w-10 h-10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-zinc-500 text-xs uppercase tracking-wider font-sans">
                        {label}
                      </p>
                      <p className="text-white font-sans font-medium">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </AnimSection>
            <AnimSection>
              <div className="bg-black border border-zinc-800 p-8">
                <h3 className="font-serif text-xl text-white mb-6 pb-4 border-b border-zinc-800">
                  Request a Quote
                </h3>
                <InquiryForm compact />
              </div>
            </AnimSection>
          </div>
        </div>
      </section>
    </div>
  );
}
