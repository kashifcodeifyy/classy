import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-zinc-800">
      {/* Top CTA strip */}
      <div className="bg-black border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="section-label mb-2">Ready to Ride in Style?</p>
            <h3 className="font-serif text-3xl text-white">
              Book Your Luxury Experience Today
            </h3>
          </div>
          <div className="flex gap-4">
            <Link to="/contact" className="btn-gold">
              Request a Quote
            </Link>
            <a href="tel:+1(647)500-9319" className="btn-outline-gold">
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="mb-6">
            <span className="font-serif text-3xl font-bold text-white block">
              CLASSY
            </span>
            <span className="text-gold font-sans text-[10px] tracking-[0.5em] uppercase">
              Limousine Buses
            </span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed font-sans mb-6">
            Elevating your journey with unmatched luxury, professional service,
            and an exceptional fleet. Your premier choice for every occasion.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-gold hover:text-gold transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-sans font-semibold tracking-widest uppercase text-xs mb-6 pb-3 border-b border-zinc-800">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              { label: "Home", path: "/" },
              { label: "About Us", path: "/about" },
              { label: "Our Services", path: "/services" },
              { label: "Contact Us", path: "/contact" },
              { label: "Request a Quote", path: "/contact" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className="flex items-center gap-2 text-zinc-400 hover:text-gold text-sm font-sans transition-colors duration-200"
                >
                  <ChevronRight size={12} className="text-gold" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-sans font-semibold tracking-widest uppercase text-xs mb-6 pb-3 border-b border-zinc-800">
            Our Services
          </h4>
          <ul className="space-y-3">
            {[
              "Limousine Buses",
              "Executive Sedans",
              "Party Buses",
              "Wedding Packages",
              "Corporate Transfers",
              "Airport Transfers",
            ].map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="flex items-center gap-2 text-zinc-400 hover:text-gold text-sm font-sans transition-colors duration-200"
                >
                  <ChevronRight size={12} className="text-gold" />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-sans font-semibold tracking-widest uppercase text-xs mb-6 pb-3 border-b border-zinc-800">
            Contact Us
          </h4>
          <ul className="space-y-4">
            <li>
              <a
                href="tel:+18005551234"
                className="flex items-start gap-3 text-zinc-400 hover:text-gold transition-colors group"
              >
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm font-sans"> +1 (647) 500-9319</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@classylimobuses.com"
                className="flex items-start gap-3 text-zinc-400 hover:text-gold transition-colors"
              >
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm font-sans">
                  info@classylimobuses.com
                </span>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-zinc-400">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm font-sans">
                  123 Luxury Lane, Beverly Hills, CA 90210
                </span>
              </div>
            </li>
          </ul>

          <div className="mt-6 p-4 border border-zinc-800 bg-black">
            <p className="text-gold text-xs font-sans uppercase tracking-widest mb-1">
              Hours of Operation
            </p>
            <p className="text-zinc-300 text-sm font-sans">
              24 Hours / 7 Days a Week
            </p>
            <p className="text-zinc-500 text-xs mt-1">
              Available for all occasions
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-600 font-sans">
          <p>
            © {new Date().getFullYear()} Classy Limousine Buses. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
