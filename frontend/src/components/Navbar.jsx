import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-black border-b border-zinc-800 py-2 px-6 hidden md:flex items-center justify-between text-xs font-sans tracking-wider">
        <span className="text-zinc-500 uppercase tracking-widest">
          Premium Luxury Transportation
        </span>
        <div className="flex items-center gap-6">
          <a
            href="tel:+18005551234"
            className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            <Phone size={12} />
            <span>+1 (800) 555-1234</span>
          </a>
          <span className="text-zinc-700">|</span>
          <a
            href="mailto:info@classylimobuses.com"
            className="text-zinc-400 hover:text-gold transition-colors"
          >
            info@classylimobuses.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "nav-glass shadow-2xl top-0"
            : "bg-transparent top-0 md:top-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group">
            <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors duration-300">
              CLASSY
            </span>
            <span className="text-gold font-sans text-[10px] tracking-[0.5em] uppercase font-light -mt-0.5">
              Limousine Buses
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm font-medium tracking-widest uppercase border-gold-animated pb-1 transition-colors duration-200
                  ${
                    location.pathname === link.path
                      ? "text-gold"
                      : "text-zinc-300 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-gold text-xs ml-2">
              Get a Quote
            </Link>
          </div>

          {/* Mobile menu btn */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gold p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="bg-black border-t border-zinc-800 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm uppercase tracking-widest py-2 border-b border-zinc-900
                  ${
                    location.pathname === link.path
                      ? "text-gold"
                      : "text-zinc-300"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="btn-gold text-center text-xs mt-2">
              Request a Quote
            </Link>
            <a
              href="tel:+18005551234"
              className="flex items-center gap-2 text-gold text-sm mt-1"
            >
              <Phone size={14} /> +1 (647) 500-9319
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
