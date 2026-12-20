import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoCta from "@/components/DemoCta";
import FaqList from "@/components/FaqList";
import { WORK } from "@/data/work";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" } as const;

const SERVICES = [
  {
    title: "Speed-to-lead",
    body: "A new lead gets a call in seconds. The agent qualifies them with your questions, books the appointment, and logs the next step.",
  },
  {
    title: "Custom CRMs",
    body: "A CRM built around your pipeline, with follow-ups, reminders, and work orders that create themselves.",
  },
  {
    title: "Workflows",
    body: "Intake, job updates, documents, invoicing follow-up, and state filings, done in the tools and templates you already use.",
  },
  {
    title: "RFP response",
    body: "The agent finds bids worth chasing, reads the full solicitation, and drafts from the firm's own past work. A person reviews before anything is submitted.",
  },
];

const INDUSTRIES = ["Government contracting", "Fire protection", "Environmental services", "Electrical contracting", "Events"];

const FAQS = [
  {
    q: "What does Fyro Agents build?",
    a: "Custom AI agents, CRMs, and workflows for service companies and government contractors.",
  },
  {
    q: "Who is this for?",
    a: "Service businesses that live on leads, jobs, and follow-up, and government contractors who spend too many hours on RFPs.",
  },
  {
    q: "What happens on the demo?",
    a: "Fifteen minutes. You show how the business runs. We tell you what we would build, including whether the 10 hours of free work going into 2027 is a fit.",
  },
  {
    q: "How do we get started?",
    a: "Book a demo call, or ask the chat assistant to find a time.",
  },
];

export default function Home() {
  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <Navbar />

      <section className="fy-hero">
        <div style={wrap} className="fy-hero-inner">
          <p className="fy-kicker">Fyro Agents</p>
          <h1>The work gets done before your team has to chase it.</h1>
          <p className="fy-hero-lede">
            Custom AI agents, CRMs, and workflows for service companies and government contractors.
            Leads get called back, bids get drafted, and follow-up goes out while the team is on the job.
          </p>
          <DemoCta align="center" secondary="how" />
        </div>

        <div style={wrap}>
          <div className="fy-product" aria-label="Fyro systems at work">
            <div className="fy-product-bar">
              <span>Fyro workspace</span>
              <span>Service operations</span>
            </div>
            <div className="fy-product-grid">
              <article>
                <p>Speed-to-lead</p>
                <h2>New lead</h2>
                <ol>
                  <li>Form submitted</li>
                  <li>Agent calls back</li>
                  <li>Qualified and booked</li>
                </ol>
              </article>
              <article>
                <p>RFP agent</p>
                <h2>Open solicitation</h2>
                <ol>
                  <li>Portal scanned</li>
                  <li>Fit scored</li>
                  <li>Draft ready for review</li>
                </ol>
              </article>
              <article>
                <p>CRM</p>
                <h2>Inspection due</h2>
                <ol>
                  <li>Schedule generated</li>
                  <li>Work order created</li>
                  <li>Customer notice queued</li>
                </ol>
              </article>
              <article>
                <p>Workflow</p>
                <h2>Job complete</h2>
                <ol>
                  <li>Report filed</li>
                  <li>Invoice prepared</li>
                  <li>Follow-up scheduled</li>
                </ol>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="fy-industries">
        <div style={wrap}>
          <p>Running today in</p>
          <ul>
            {INDUSTRIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fy-section">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>Built for the work around the job</h2>
            <p>Each system is designed around your process, your questions, and the tools your team already uses.</p>
          </header>
          <div className="fy-cards">
            {SERVICES.map((service) => (
              <article key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
          <div className="fy-center-cta">
            <DemoCta align="center" />
          </div>
        </div>
      </section>

      <section className="fy-section fy-alt">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>See the RFP agent work</h2>
            <p>A one-minute walkthrough of how Fyro scans portals, scores fit, and drafts a proposal for a person to approve.</p>
          </header>
          <div className="fy-video">
            <video controls playsInline preload="metadata" poster="/manus-storage/rfp-explainer-poster.jpg">
              <source src="/manus-storage/rfp-explainer_9fb0697a.mp4" type="video/mp4" />
            </video>
          </div>
          <p className="fy-video-link">
            <Link href="/rfp-agent" className="fyro-link">RFP agent details</Link>
          </p>
        </div>
      </section>

      <section className="fy-section">
        <div style={wrap}>
          <header className="fy-section-head fy-head-row">
            <div>
              <h2>Systems we have built</h2>
              <p>Real software in real businesses. Clients are named by industry only.</p>
            </div>
            <Link href="/building" className="fyro-link">See all {WORK.length} projects</Link>
          </header>
          <div className="fy-work">
            {WORK.map((item) => (
              <Link key={item.slug} href="/building" className="fy-work-row">
                <p>{item.client.replace(" · ", ", ")}</p>
                <h3>{item.title}</h3>
                <span>{item.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="fy-section fy-alt">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>From demo to a working system</h2>
          </header>
          <ol className="fy-steps">
            <li>
              <h3>Book a demo</h3>
              <p>Fifteen minutes on how the business runs and where time is slipping.</p>
            </li>
            <li>
              <h3>We build it</h3>
              <p>Agents, CRM, and workflows, connected to the tools you already use.</p>
            </li>
            <li>
              <h3>It goes live</h3>
              <p>The system runs. Your team reviews the results, and we keep tuning it.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="fy-section">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>Questions before the demo</h2>
          </header>
          <FaqList items={FAQS} />
        </div>
      </section>

      <section className="fy-close">
        <div style={wrap}>
          <h2>Book a demo and see it on your operation.</h2>
          <DemoCta align="center" secondary="chat" secondaryLabel="Ask the assistant" />
        </div>
      </section>

      <Footer />

      <style>{`
        .fy-hero { padding: 72px 0 28px; text-align: center; }
        .fy-hero-inner { max-width: 820px; }
        .fy-kicker { margin: 0 0 18px; font-size: 15px; font-weight: 700; color: var(--fyro-accent-text); }
        .fy-hero h1 { font-size: clamp(40px, 6vw, 68px); line-height: 1.02; letter-spacing: -0.04em; margin: 0 auto 20px; max-width: 16ch; }
        .fy-hero-lede { font-size: 20px; line-height: 1.55; color: var(--fyro-gray-mid); max-width: 38em; margin: 0 auto 28px; }
        .fy-hero .fy-demo-cta { justify-items: center; }
        .fy-hero .fy-demo-offer { margin-left: auto; margin-right: auto; }

        .fy-product { margin-top: 56px; text-align: left; background: #F4F6F8; border: 1px solid var(--fyro-border); border-radius: 24px; padding: 18px; }
        .fy-product-bar { display: flex; justify-content: space-between; gap: 16px; padding: 6px 10px 16px; font-size: 14px; font-weight: 700; color: var(--fyro-gray-mid); }
        .fy-product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .fy-product-grid article { background: #fff; border: 1px solid var(--fyro-border); border-radius: 16px; padding: 18px; min-height: 210px; }
        .fy-product-grid p { margin: 0 0 8px; font-size: 13px; font-weight: 700; color: var(--fyro-accent-text); }
        .fy-product-grid h2 { font-size: 22px; margin: 0 0 14px; }
        .fy-product-grid ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
        .fy-product-grid li { font-size: 15px; color: var(--fyro-gray-dark); padding-left: 14px; position: relative; }
        .fy-product-grid li::before { content: ""; position: absolute; left: 0; top: 0.55em; width: 6px; height: 6px; border-radius: 50%; background: var(--fyro-orange); }

        .fy-industries { padding: 28px 0 8px; }
        .fy-industries > div { display: flex; gap: 24px; flex-wrap: wrap; align-items: baseline; justify-content: center; }
        .fy-industries p { margin: 0; color: var(--fyro-gray-mid); }
        .fy-industries ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 22px; margin: 0; padding: 0; }
        .fy-industries li { font-weight: 700; }

        .fy-section { padding: 88px 0; }
        .fy-alt { background: #F7F8FA; }
        .fy-section-head { max-width: 680px; margin: 0 auto 40px; text-align: center; }
        .fy-head-row { max-width: none; display: flex; justify-content: space-between; align-items: flex-end; text-align: left; gap: 24px; flex-wrap: wrap; }
        .fy-section h2, .fy-close h2 { font-size: clamp(32px, 4vw, 48px); letter-spacing: -0.03em; margin-bottom: 12px; }
        .fy-section-head p { font-size: 18px; line-height: 1.55; color: var(--fyro-gray-mid); }

        .fy-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .fy-cards article { border: 1px solid var(--fyro-border); border-radius: 18px; padding: 28px; background: #fff; }
        .fy-cards h3 { font-size: 24px; margin-bottom: 10px; }
        .fy-cards p { color: var(--fyro-gray-mid); line-height: 1.55; margin: 0; }
        .fy-center-cta { margin-top: 36px; display: flex; justify-content: center; }

        .fy-video { max-width: 920px; margin: 0 auto; border-radius: 20px; overflow: hidden; background: #111; }
        .fy-video video { width: 100%; display: block; aspect-ratio: 16/9; }
        .fy-video-link { text-align: center; margin-top: 20px; }

        .fy-work { border-top: 1px solid var(--fyro-border); }
        .fy-work-row { display: grid; grid-template-columns: 240px 1fr 1.3fr; gap: 24px; padding: 22px 0; border-bottom: 1px solid var(--fyro-border); text-decoration: none; color: inherit; }
        .fy-work-row p { margin: 0; color: var(--fyro-gray-mid); font-size: 15px; }
        .fy-work-row h3 { font-size: 22px; margin: 0; }
        .fy-work-row span { color: var(--fyro-gray-mid); line-height: 1.5; }

        .fy-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .fy-steps li { background: #fff; border: 1px solid var(--fyro-border); border-radius: 18px; padding: 24px; }
        .fy-steps h3 { font-size: 22px; margin-bottom: 8px; }
        .fy-steps p { margin: 0; color: var(--fyro-gray-mid); line-height: 1.5; }

        .fy-close { padding: 80px 0 96px; text-align: center; }
        .fy-close h2 { max-width: 16ch; margin: 0 auto 24px; }

        @media (max-width: 900px) {
          .fy-product-grid, .fy-cards, .fy-steps, .fy-work-row { grid-template-columns: 1fr; }
          .fy-hero, .fy-section, .fy-close, .fy-industries { padding-left: 0; padding-right: 0; }
          .fy-hero-inner, .fy-hero > div, .fy-section > div, .fy-close > div, .fy-industries > div { padding-left: 20px; padding-right: 20px; }
          .fy-hero h1 { max-width: none; }
        }
      `}</style>
    </div>
  );
}
