import { useRef, useState, useEffect } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import InquiryForm from "../components/InquiryForm";

function useInView(ref, threshold = 0.1) {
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

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (647) 500-9319",
    sub: "Available 24/7",
    href: "tel:+16475009319",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@classylimobuses.com",
    sub: "Reply within 2 hours",
    href: "mailto:info@classylimobuses.com",
  },
  {
    icon: MapPin,
    label: "Our Office",
    value: "123 Luxury Lane",
    sub: "Beverly Hills, CA 90210",
    href: "#",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "24 Hours / 7 Days",
    sub: "Always available",
    href: null,
  },
];

export default function Contact() {
  return (
    <div className="bg-black pt-24">
      {/* ── PAGE HERO ── */}
      <section
        className="relative py-28 px-6 flex items-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/82" />
        <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold opacity-50" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold opacity-50" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="section-label mb-3">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Contact <span className="text-gold-gradient italic">Us</span>
          </h1>
          <div
            style={{
              width: 80,
              height: 2,
              background: "linear-gradient(90deg, #D4AF37, #B8960C)",
              marginTop: 16,
            }}
          />
        </div>
      </section>

      {/* ── CONTACT INFO CARDS ── */}
      <section className="py-16 px-6 bg-charcoal border-b border-zinc-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACT_INFO.map((item) => (
            <AnimSection key={item.label}>
              {item.href && item.href !== "#" ? (
                <a
                  href={item.href}
                  className="luxury-card bg-black p-6 flex flex-col items-center text-center block hover:bg-charcoal"
                >
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mb-4">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest font-sans mb-1">
                    {item.label}
                  </p>
                  <p className="text-white font-sans text-sm font-medium">
                    {item.value}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1">{item.sub}</p>
                </a>
              ) : (
                <div className="luxury-card bg-black p-6 flex flex-col items-center text-center">
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mb-4">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest font-sans mb-1">
                    {item.label}
                  </p>
                  <p className="text-white font-sans text-sm font-medium">
                    {item.value}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1">{item.sub}</p>
                </div>
              )}
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ── MAIN FORM SECTION ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left: info */}
            <AnimSection className="lg:col-span-2">
              <p className="section-label mb-4">Send an Inquiry</p>
              <h2 className="font-display text-4xl text-white mb-5">
                Let's Plan Your{" "}
                <span className="text-gold-gradient italic">Perfect Ride</span>
              </h2>
              <div
                style={{
                  width: 80,
                  height: 2,
                  background: "linear-gradient(90deg, #D4AF37, #B8960C)",
                  marginBottom: 24,
                }}
              />
              <p className="text-zinc-400 font-sans leading-relaxed mb-8">
                Fill in the inquiry form and our dedicated reservations team
                will respond with a personalized quote within 24 hours. No
                obligation — just exceptional service.
              </p>

              <div className="space-y-4 mb-8">
                <div className="border border-zinc-800 p-5 hover:border-zinc-700 transition-colors">
                  <h4 className="text-gold font-sans text-xs uppercase tracking-widest mb-2">
                    Fast Response
                  </h4>
                  <p className="text-zinc-400 text-sm font-sans">
                    We guarantee a response to all inquiries within 24 hours,
                    often much sooner.
                  </p>
                </div>
                <div className="border border-zinc-800 p-5 hover:border-zinc-700 transition-colors">
                  <h4 className="text-gold font-sans text-xs uppercase tracking-widest mb-2">
                    Custom Quotes
                  </h4>
                  <p className="text-zinc-400 text-sm font-sans">
                    Every quote is tailored specifically to your event, group
                    size, and requirements.
                  </p>
                </div>
                <div className="border border-zinc-800 p-5 hover:border-zinc-700 transition-colors">
                  <h4 className="text-gold font-sans text-xs uppercase tracking-widest mb-2">
                    No Hidden Fees
                  </h4>
                  <p className="text-zinc-400 text-sm font-sans">
                    Transparent pricing with everything included. What you see
                    is what you pay.
                  </p>
                </div>
              </div>

              <div className="p-5 border border-gold/20 bg-gold/5">
                <div className="flex items-start gap-3">
                  <MessageSquare
                    size={18}
                    className="text-gold mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-white font-sans text-sm font-semibold mb-1">
                      Prefer to talk?
                    </p>
                    <p className="text-zinc-400 text-xs mb-3">
                      Our team is available around the clock to discuss your
                      needs directly.
                    </p>
                    <a
                      href="tel:+18005551234"
                      className="text-gold text-sm font-semibold font-sans hover:underline"
                    >
                      +1 (800) 555-1234
                    </a>
                  </div>
                </div>
              </div>
            </AnimSection>

            {/* Right: form */}
            <AnimSection className="lg:col-span-3">
              <div className="bg-charcoal border border-zinc-800 p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-zinc-800">
                  <div className="w-8 h-8 bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <MessageSquare size={14} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-white">
                      Inquiry Form
                    </h3>
                    <p className="text-zinc-500 text-xs font-sans">
                      All fields marked * are required
                    </p>
                  </div>
                </div>
                <InquiryForm />
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6 bg-charcoal border-t border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <AnimSection className="text-center mb-12">
            <p className="section-label mb-3">FAQ</p>
            <h2 className="font-display text-3xl text-white">
              Common Questions
            </h2>
            <div className="gold-divider mt-4" />
          </AnimSection>
          <div className="space-y-4">
            {[
              {
                q: "How far in advance should I book?",
                a: "We recommend booking at least 2–4 weeks in advance for regular bookings, and 2–3 months for weddings and large events to ensure your preferred vehicle is available.",
              },
              {
                q: "What is your cancellation policy?",
                a: "Cancellations made 72+ hours before the booking receive a full refund. Cancellations within 48 hours may be subject to a fee. Please contact us to discuss your specific situation.",
              },
              {
                q: "Do you provide service outside the city?",
                a: "Absolutely! We provide luxury transportation across the region and can accommodate long-distance travel requests. Additional mileage fees may apply.",
              },
              {
                q: "Are gratuities included in the price?",
                a: "Gratuity is not included in our quoted price and is entirely at your discretion. A standard tip of 15–20% is appreciated by our chauffeurs for exceptional service.",
              },
            ].map((faq, i) => (
              <AnimSection key={i}>
                <details className="group border border-zinc-800 hover:border-zinc-700 transition-colors">
                  <summary className="p-5 cursor-pointer flex items-center justify-between text-white font-sans text-sm font-medium list-none">
                    {faq.q}
                    <span className="text-gold ml-4 group-open:rotate-45 transition-transform duration-200 text-lg font-light">
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-zinc-400 text-sm font-sans leading-relaxed border-t border-zinc-800 pt-4">
                    {faq.a}
                  </div>
                </details>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
