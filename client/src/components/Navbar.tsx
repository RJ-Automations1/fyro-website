import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import FyroLogo from "./FyroLogo";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Projects", href: "/building" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <header className="fy-nav">
        <div className="fy-nav-inner">
          <Link href="/" className="fy-nav-logo" aria-label="Fyro home">
            <FyroLogo variant="nav" theme="light" height={28} />
          </Link>

          <nav className="fy-nav-links" aria-label="Main">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="fy-nav-cta">
            <Link href="/contact" className="fyro-btn-primary">
              Book a free demo
            </Link>
          </div>

          <button
            type="button"
            className="fy-nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="fy-nav-sheet">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="fyro-btn-primary" style={{ marginTop: 20 }}>
              Book a free demo
            </Link>
            <p style={{ marginTop: 12, fontSize: 15, lineHeight: 1.45, color: "var(--fyro-gray-mid)" }}>
              Book a demo call. We're offering 10 hours of free work going into 2027.
            </p>
          </div>
        )}
      </header>

      <style>{`
        .fy-nav {
          position: sticky; top: 0; z-index: 100;
          background: #fff; border-bottom: 1px solid var(--fyro-border);
        }
        .fy-nav-inner { max-width: 1180px; margin: 0 auto; padding: 0 32px; height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .fy-nav-logo { display: flex; align-items: center; }
        .fy-nav-links { display: flex; align-items: center; gap: 28px; }
        .fy-nav-links a { font-size: 16px; font-weight: 600; color: var(--fyro-gray-dark); text-decoration: none; }
        .fy-nav-links a:hover, .fy-nav-links a[aria-current] { color: var(--fyro-near-black); }
        .fy-nav-cta .fyro-btn-primary { font-size: 15px; padding: 10px 16px; }
        .fy-nav-toggle { display: none; background: none; border: none; color: var(--fyro-near-black); padding: 6px; }
        .fy-nav-sheet { display: flex; flex-direction: column; padding: 8px 24px 28px; background: #fff; border-top: 1px solid var(--fyro-border); min-height: calc(100dvh - 64px); }
        .fy-nav-sheet a:not(.fyro-btn-primary) { padding: 16px 0; font-size: 18px; font-weight: 600; color: var(--fyro-near-black); text-decoration: none; border-bottom: 1px solid var(--fyro-border); }
        @media (max-width: 860px) {
          .fy-nav-links, .fy-nav-cta { display: none; }
          .fy-nav-toggle { display: inline-flex; }
          .fy-nav-inner { padding: 0 20px; height: 64px; }
        }
      `}</style>
    </>
  );
}
