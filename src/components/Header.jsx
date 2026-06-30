import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { primaryNav, moreNav, siteInfo } from "../data/siteData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const closeMore = () => {
    moreTimeout.current = setTimeout(() => setMoreOpen(false), 150);
  };

  const openMore = () => {
    if (moreTimeout.current) clearTimeout(moreTimeout.current);
    setMoreOpen(true);
  };

  const Logo = () => (
    <NavLink to="/" className="flex items-center gap-3 group">
      <div className="w-11 h-11 rounded-xl bg-brand/10 border border-brand/30 flex items-center justify-center group-hover:border-brand/60 transition-colors">
        <svg viewBox="0 0 100 100" className="w-7 h-7">
          <path
            d="M20,80 L20,20 L50,20 C65,20 65,35 50,35 C65,35 65,50 50,50 L20,50 M50,50 L80,50 L80,80 L20,80"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold tracking-tight text-white font-[Outfit]">
          {siteInfo.name.split(" ")[0]}
        </span>
        <span className="text-[10px] tracking-[0.2em] text-gray uppercase -mt-1">
          {siteInfo.name.split(" ")[1]}
        </span>
      </div>
    </NavLink>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-dark/95 backdrop-blur-xl border-white/10 py-3 shadow-lg shadow-black/20"
          : "bg-gradient-to-b from-dark/80 to-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1.5 border border-white/10 backdrop-blur-sm">
            {primaryNav.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? "text-dark bg-brand"
                      : "text-light/80 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div
              className="relative"
              onMouseEnter={openMore}
              onMouseLeave={closeMore}
            >
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  moreOpen
                    ? "text-white bg-white/10"
                    : "text-light/80 hover:text-white hover:bg-white/10"
                }`}
              >
                More <ChevronDown size={14} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>

              {moreOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-44 bg-dark-2/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl"
                  onMouseEnter={openMore}
                  onMouseLeave={closeMore}
                >
                  {moreNav.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                          isActive
                            ? "text-brand bg-brand/10"
                            : "text-light/80 hover:text-white hover:bg-white/5"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <NavLink
            to="/contact"
            className="hidden lg:inline-flex items-center px-6 py-2.5 text-sm font-bold text-dark bg-gradient-to-r from-brand to-brand-dark hover:from-brand-light hover:to-brand rounded-full transition-all hover:shadow-lg hover:shadow-brand/25 hover:-translate-y-0.5"
          >
            Get a Quote
          </NavLink>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden absolute inset-x-0 top-full min-h-svh bg-dark/98 backdrop-blur-2xl transition-all duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col p-6 gap-2 max-w-md mx-auto h-full overflow-y-auto">
          {[...primaryNav, ...moreNav].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-5 py-3.5 text-lg font-medium rounded-xl transition-colors ${
                  isActive ? "text-dark bg-brand" : "text-light/80 hover:text-white hover:bg-white/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-5 py-4 text-center text-dark bg-brand rounded-xl font-bold text-lg"
          >
            Get a Quote
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
