import { Link } from "react-router-dom";
import { Globe, Send, Camera, Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { siteInfo, primaryNav, moreNav } from "../data/siteData";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-dark-2 border-t border-white/10 relative overflow-hidden bg-glow-gold">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-70" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 rounded-lg bg-brand/10 border border-brand/30 group-hover:border-brand/60 flex items-center justify-center transition-colors">
                <svg viewBox="0 0 100 100" className="w-6 h-6">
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
                <span className="text-lg font-bold text-white font-[Outfit]">BBC</span>
                <span className="text-[10px] tracking-[0.2em] text-gray uppercase -mt-1">CONSTRUCTION</span>
              </div>
            </Link>
            <p className="text-gray text-sm leading-relaxed mb-6">
              A Saudi family-owned builder dedicated to world-class heavy steel structures, industrial facilities, and infrastructure.
            </p>
            <div className="flex gap-3">
              {[Globe, Send, Camera].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand/20 hover:text-brand flex items-center justify-center text-gray transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Navigation</h3>
            <ul className="space-y-3">
              {primaryNav.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray hover:text-brand text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {moreNav.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray hover:text-brand text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray text-sm">
                <MapPin size={18} className="text-brand mt-0.5 shrink-0" />
                <span>{siteInfo.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray text-sm">
                <Phone size={18} className="text-brand shrink-0" />
                <span>{siteInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-gray text-sm">
                <Phone size={18} className="text-brand shrink-0" />
                <span>{siteInfo.mobile}</span>
              </li>
              <li className="flex items-center gap-3 text-gray text-sm">
                <Mail size={18} className="text-brand shrink-0" />
                <span>{siteInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray text-sm text-center md:text-left">
            &copy; {siteInfo.year} {siteInfo.name}. All rights reserved. 100% Employee Owned.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-gray hover:text-brand text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-gray hover:text-brand text-sm transition-colors">
              Terms of Use
            </Link>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-brand text-dark hover:bg-brand-dark flex items-center justify-center transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
