import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaFileAlt } from "react-icons/fa";

const navLinks = [
  { label: "About",          to: "about" },
  { label: "Education",      to: "education" },
  { label: "Experience",     to: "experience" },
  { label: "Projects",       to: "projects" },
  { label: "Skills",         to: "skills" },
  { label: "Certifications", to: "certifications" },
  { label: "Contact",        to: "contact" },
];

export default function Navbar({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md shadow-lg shadow-[#00828F]/5" : "bg-transparent"
      }`}
      style={scrolled ? { backgroundColor: "var(--c-nav)" } : {}}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo — beam border, NO text ── */}
          <Link to="hero" smooth={true} duration={500} className="cursor-pointer">
            <div className="logo-beam-wrapper" style={{ width: 42, height: 42 }}>
              <div className="logo-beam-layer" />
              <div className="logo-beam-inner" style={{ width: 38, height: 38, background: "var(--c-bg)" }}>
                <img
                  src="/dg-logo.png"
                  alt="DG Logo"
                  style={{ width: 38, height: 38, objectFit: "contain", borderRadius: 14, padding: 2 }}
                />
              </div>
            </div>
          </Link>

          {/* ── Desktop Nav — simple pill, no beam ── */}
          <div className="hidden md:block">
            <div className="nav-pill-wrapper">
              <div className="nav-pill-inner">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-64}
                    spy={true}
                    activeClass="active-link"
                    className="nav-link-hover group px-3.5 py-2 text-sm cursor-pointer rounded-full relative"
                    style={{ color: "var(--c-m70)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Resume button (desktop) + hamburger (mobile) ── */}
          <div className="flex items-center gap-2">
            {onOpenResume && (
              <div className="hidden md:block">
                <button
                  onClick={onOpenResume}
                  className="es-btn-beam cursor-pointer"
                >
                  <span
                    className="es-btn-inner px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--c-card)",
                      color: "var(--c-text1)",
                    }}
                  >
                    <FaFileAlt size={12} className="text-[#E9B769]" />
                    Resume
                  </span>
                </button>
              </div>
            )}
            <button
              className="md:hidden transition-colors"
              style={{ color: "var(--c-m70)" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div
          className="md:hidden backdrop-blur-md border-t"
          style={{ backgroundColor: "var(--c-nav)", borderColor: "var(--c-border)" }}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-64}
                onClick={() => setMenuOpen(false)}
                className="nav-link-hover group py-2 px-3 rounded-md cursor-pointer text-sm relative"
                style={{ color: "var(--c-m70)" }}
              >
                {link.label}
              </Link>
            ))}
            {onOpenResume && (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold border"
                style={{
                  borderColor: "rgba(0,130,143,0.45)",
                  backgroundColor: "rgba(0,130,143,0.14)",
                  color: "var(--c-text1)",
                }}
              >
                <FaFileAlt size={13} className="text-[#E9B769]" />
                Request Resume
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
