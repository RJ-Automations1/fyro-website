/**
 * FYRO — SPEAKING PAGE
 * RJ's speaking engagements: IBM New York, Morehouse DreamMakers Summit, teaching sessions
 * Off-white bg, near-black text, red accents
 */
import { useEffect } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfferNote from "@/components/OfferNote";

const ENGAGEMENTS = [
  {
    tag: "IBM · NEW YORK",
    title: "Building AI agents that actually fit your company.",
    body: "Presented to business leaders at IBM's New York headquarters on building AI agent systems that integrate with real company workflows — not generic tools, but systems designed from the inside out. Covered the gap between AI demos and production deployments, and what it actually takes to build something that sticks.",
    img: null as string | null,
    alt: "",
    year: "2025",
    type: "Keynote presentation",
  },
  {
    tag: "MOREHOUSE COLLEGE · DREAMMAKERS SUMMIT 2026",
    title: "AI as a business tool — not a buzzword.",
    body: "Keynote speaker at Morehouse College's DreamMakers Summit 2026, presenting to student entrepreneurs and business leaders on the practical application of AI agents for service-based businesses. Focused on real implementation, real ROI, and the mindset shift required to go from experimenting with AI to actually transforming how a business operates.",
    img: null as string | null,
    alt: "",
    year: "2026",
    type: "Summit keynote",
  },
  {
    tag: "MOREHOUSE COLLEGE · VOICE AGENTS WORKSHOP",
    title: "Teaching the next generation to build with AI.",
    body: "Led a hands-on workshop at Morehouse College on building voice agents and conversational AI systems. Students learned how to architect, build, and deploy real AI agents — not just use existing tools, but understand the underlying systems and build custom solutions for real business problems.",
    img: null as string | null,
    alt: "",
    year: "2026",
    type: "Workshop",
  },
  {
    tag: "AFROTECH 2025 · HOUSTON",
    title: "Fyro selected and featured at AfroTech 2025.",
    body: "Fyro was selected to compete and was featured at AfroTech 2025 in Houston — recognized for building custom AI agent systems for service-based and entrepreneurial businesses. One of the few companies showcased for purpose-built AI that goes beyond off-the-shelf tools and integrates directly into how a business actually operates.",
    img: null as string | null,
    alt: "",
    year: "2025",
    type: "Competition & feature",
  },
];


export default function Speaking() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const sectionStyle = { maxWidth: 1200, margin: "0 auto", padding: "0 2.5rem" };

  return (
    <div style={{ background: "var(--fyro-bg)", minHeight: "100vh" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ paddingTop: 0, background: "var(--fyro-bg)" }}>
        <div style={{ ...sectionStyle, padding: "5rem 2.5rem 4rem" }}>
          <div className="fade-up" style={{ marginBottom: "1.75rem" }}>
            <span className="fyro-category-pill">Speaking & engagements</span>
          </div>
          <h1
            className="fade-up"
            style={{
              fontFamily: "var(--fyro-font)",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 800,
              color: "var(--fyro-near-black)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              maxWidth: 800,
              marginBottom: "1.25rem",
            }}
          >
            Where the work gets recognized.
          </h1>
          <p
            className="fade-up"
            style={{
              fontFamily: "var(--fyro-font)",
              fontSize: "1.05rem",
              color: "var(--fyro-gray-mid)",
              lineHeight: 1.75,
              maxWidth: 560,
            }}
          >
            From IBM's headquarters in New York to Morehouse College's DreamMakers Summit — and Fyro selected to compete and be featured at AfroTech 2025 in Houston. Sharing the real-world application of custom AI agents with business leaders, entrepreneurs, and the next generation of builders.
          </p>
        </div>
      </section>

      {/* ── ENGAGEMENTS ── */}
      {ENGAGEMENTS.map((eng, i) => (
        <section
          key={eng.tag}
          style={{
            padding: "6rem 0",
            background: i % 2 === 0 ? "var(--fyro-bg-section)" : "var(--fyro-bg)",
            borderTop: "1px solid var(--fyro-border)",
          }}
        >
          <div style={sectionStyle}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1.5rem",
                alignItems: "start",
                maxWidth: 760,
              }}
              id={`eng-grid-${i}`}
            >
              {/* Text side */}
              <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                <div className="fade-up" style={{ marginBottom: "1rem" }}>
                  <span className="fyro-section-label">{eng.tag}</span>
                </div>
                <h2
                  className="fade-up"
                  style={{
                    fontFamily: "var(--fyro-font)",
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    fontWeight: 800,
                    color: "var(--fyro-near-black)",
                    letterSpacing: "-0.025em",
                    marginBottom: "1.25rem",
                    lineHeight: 1.1,
                  }}
                >
                  {eng.title}
                </h2>
                <p
                  className="fade-up"
                  style={{
                    fontFamily: "var(--fyro-font)",
                    fontSize: "1rem",
                    color: "var(--fyro-gray-mid)",
                    lineHeight: 1.8,
                    marginBottom: "1.75rem",
                  }}
                >
                  {eng.body}
                </p>
                <div className="fade-up" style={{ display: "flex", gap: "2rem" }}>
                  <div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.85rem", letterSpacing: "0", color: "var(--fyro-gray-mid)", marginBottom: "0.25rem" }}>Year</div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", fontWeight: 600, color: "var(--fyro-near-black)" }}>{eng.year}</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.85rem", letterSpacing: "0", color: "var(--fyro-gray-mid)", marginBottom: "0.25rem" }}>Format</div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", fontWeight: 600, color: "var(--fyro-near-black)" }}>{eng.type}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <style>{`
            @media (max-width: 768px) {
              #eng-grid-${i} { grid-template-columns: 1fr !important; }
              #eng-grid-${i} > * { order: unset !important; }
            }
          `}</style>
        </section>
      ))}


      {/* ── SPEAKING INQUIRY ── */}
      <section style={{ padding: "6rem 0", background: "var(--fyro-bg)", borderTop: "1px solid var(--fyro-border)" }}>
        <div style={sectionStyle}>
          <div className="fade-up">
            <div style={{ marginBottom: "0.75rem" }}>
              <span className="fyro-section-label">Speaking inquiries</span>
            </div>
            <h2
              style={{
                fontFamily: "var(--fyro-font)",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                fontWeight: 800,
                color: "var(--fyro-near-black)",
                letterSpacing: "-0.025em",
                marginBottom: "1rem",
              }}
            >
              Interested in having RJ speak at your event?
            </h2>
            <p
              style={{
                fontFamily: "var(--fyro-font)",
                fontSize: "1rem",
                color: "var(--fyro-gray-mid)",
                lineHeight: 1.75,
                maxWidth: 480,
                marginBottom: "2rem",
              }}
            >
              RJ speaks on AI implementation, custom agent development, and the practical
              application of AI for service-based businesses. Available for keynotes,
              panels, workshops, and corporate events.
            </p>
            <Link href="/contact" className="fyro-btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              Book a free demo
            </Link>
            <OfferNote />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
