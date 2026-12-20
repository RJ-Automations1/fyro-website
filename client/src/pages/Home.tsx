import { useRef, useState } from "react";
import { Link } from "wouter";
import { Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoCta from "@/components/DemoCta";
import FaqList from "@/components/FaqList";
import { WORK } from "@/data/work";

const wrap = { maxWidth: 1180, margin: "0 auto", padding: "0 32px" } as const;

const SERVICES = [
  {
    title: "Speed-to-lead call agent",
    lead: "A new lead gets a phone call in seconds, not hours.",
    body: "The agent calls every new lead back, qualifies them with your questions, books the appointment, and logs the next step in your CRM. It works nights, weekends, and holidays.",
  },
  {
    title: "Custom CRMs",
    lead: "A CRM built around how your team already works.",
    body: "Your pipeline, stages, and fields, with follow-ups, reminders, and work orders that create themselves. Customer history stays in one place, connected to calls, texts, email, and invoicing.",
  },
  {
    title: "Custom workflows",
    lead: "The busywork around the job, done automatically.",
    body: "Client intake, job updates, review requests, reports, close-out packets, invoicing follow-up, and state portal filings, built around the documents and tools you already use.",
  },
  {
    title: "RFP response agent",
    lead: "Find the bids worth chasing and draft the response.",
    body: "The agent watches procurement portals, reads the full solicitation, scores fit against real past performance, and drafts from the firm's own prior work. A person reviews everything before it is submitted.",
  },
];

const VIDEO_CHAPTERS = [
  { t: "Scans every government portal for you", at: 0 },
  { t: "Matches bids to what your company does", at: 9 },
  { t: "Scores your likelihood to win", at: 19 },
  { t: "Sends it to you to approve", at: 34 },
  { t: "Writes the full proposal, ready to submit", at: 48 },
];

const INDUSTRIES = ["Government contracting", "Fire protection", "Environmental services", "Electrical contracting", "Events"];

const FAQS = [
  {
    q: "What does Fyro Agents build?",
    a: "Custom AI agents, CRMs, and workflows for service companies and government contractors. That includes speed-to-lead calling, proposal work, intake, follow-up, documents, and the internal software those jobs run on.",
  },
  {
    q: "Who is this for?",
    a: "Service businesses that live on leads, jobs, and follow-up, plus government contractors who spend too many hours on RFPs. Fyro already has systems running in government contracting, fire protection, environmental services, electrical contracting, and events.",
  },
  {
    q: "What happens on the demo?",
    a: "Fifteen minutes. You show how the business runs and where leads or hours are slipping. We tell you what we would build and whether the 10 hours of free work going into 2027 is a fit.",
  },
  {
    q: "Do you sell a generic chatbot?",
    a: "No. Each system is built around your process, your questions, and the tools you already use. A person still reviews anything that should not go out on its own.",
  },
  {
    q: "How do we get started?",
    a: "Book a demo call on the contact page, or ask the chat assistant to find a time. Going into 2027, we are offering 10 hours of free work with that conversation.",
  },
];

function RFPShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(-1);
  const playFrom = (at?: number) => {
    const v = ref.current;
    if (!v) return;
    if (at !== undefined) v.currentTime = at;
    setPlaying(true);
    v.play();
  };
  const onTime = () => {
    const now = ref.current?.currentTime ?? 0;
    let idx = -1;
    VIDEO_CHAPTERS.forEach((c, i) => {
      if (now >= c.at) idx = i;
    });
    setCurrent(idx);
  };
  return (
    <div className="fy-two fy-two-video">
      <div className="fy-video">
        <video
          ref={ref}
          controls={playing}
          playsInline
          preload="metadata"
          onTimeUpdate={onTime}
          onEnded={() => setPlaying(false)}
          poster="/manus-storage/rfp-explainer-poster.jpg"
        >
          <source src="/manus-storage/rfp-explainer_9fb0697a.mp4" type="video/mp4" />
        </video>
        {!playing && (
          <button type="button" onClick={() => playFrom()} className="fy-video-play" aria-label="Play the one-minute RFP agent walkthrough">
            <span className="fy-play-disc">
              <Play size={22} fill="currentColor" style={{ marginLeft: 2 }} />
            </span>
            <span>Watch the 1-minute walkthrough</span>
          </button>
        )}
      </div>
      <div>
        <h3 className="fy-h3">What the walkthrough covers</h3>
        <ol className="fy-chapters">
          {VIDEO_CHAPTERS.map((c, i) => (
            <li key={c.t}>
              <button type="button" onClick={() => playFrom(c.at)} aria-current={current === i ? "step" : undefined}>
                <span>{c.t}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: "var(--fyro-bg)", minHeight: "100vh" }}>
      <Navbar />

      <section className="fy-hero">
        <div className="fy-hero-grid" style={wrap}>
          <div>
            <h1>Custom systems for the work service companies cannot leave waiting.</h1>
            <p className="fy-hero-lede">
              Fyro Agents builds AI agents, CRMs, and workflows for service companies and government contractors.
              New leads get called back, bids get drafted, and follow-up goes out while the team is on the job.
            </p>
            <DemoCta secondary="chat" />
          </div>
          <figure className="fy-hero-photo">
            <img
              src="/manus-storage/rj_speaking_4_10cefbdc.jpeg"
              alt="Robert Robinson Jr., founder of Fyro Agents"
            />
            <figcaption>
              <strong>Robert Robinson Jr.</strong>
              <span>Founder, Fyro Agents</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="fy-band">
        <div style={wrap} className="fy-industries">
          <p>Work running today in</p>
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
            <h2>What Fyro builds</h2>
            <p>
              You keep the customer relationship. The system takes the repetitive work around it:
              the callback, the qualification, the reminder, the draft, the filing, and the invoice follow-up.
            </p>
          </header>
          <div className="fy-service-list">
            {SERVICES.map((service) => (
              <article key={service.title}>
                <h3>{service.title}</h3>
                <p className="fy-service-lead">{service.lead}</p>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
          <div className="fy-inline-cta">
            <p>Want to see one of these working in your business?</p>
            <DemoCta />
          </div>
        </div>
      </section>

      <section className="fy-section fy-alt">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>For government contractors</h2>
            <p>
              Fyro works with a lot of government contracting companies. The RFP agent finds the bids worth chasing
              and writes the first draft, so the team spends its time on the win.
            </p>
          </header>
          <RFPShowcase />
          <p style={{ marginTop: 28 }}>
            <Link href="/rfp-agent" className="fyro-link">RFP agent details</Link>
          </p>
        </div>
      </section>

      <section className="fy-section">
        <div style={wrap}>
          <header className="fy-section-head fy-head-row">
            <div>
              <h2>Systems we have built</h2>
              <p>Real software running inside real businesses. Clients are named by industry only.</p>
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
        <div style={wrap} className="fy-founder">
          <img src="/manus-storage/rj_morehouse_teaching_2665d36f.jpeg" alt="Robert Robinson Jr. teaching a workflow at Morehouse" />
          <div>
            <h2>Built with the operator in the room</h2>
            <p>
              Robert Robinson Jr. founded Fyro Agents to build the systems service companies actually run on.
              He has spoken at IBM New York and Morehouse College’s DreamMakers Summit, and was featured at AfroTech 2025.
            </p>
            <Link href="/founder" className="fyro-link">Meet the founder</Link>
          </div>
        </div>
      </section>

      <section className="fy-section">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>From demo to a working system</h2>
          </header>
          <ol className="fy-steps">
            <li>
              <h3>Book a free demo</h3>
              <p>Fifteen minutes. Show us how the business runs and where leads or hours are slipping.</p>
            </li>
            <li>
              <h3>We build the system</h3>
              <p>Custom agents, CRM, and workflows, connected to the tools you already use.</p>
            </li>
            <li>
              <h3>It goes to work</h3>
              <p>The system runs around the clock. You review the results and we keep tuning it.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="fy-section fy-alt">
        <div style={wrap}>
          <header className="fy-section-head">
            <h2>Questions before the demo</h2>
          </header>
          <FaqList items={FAQS} />
        </div>
      </section>

      <section className="fy-close">
        <div style={wrap}>
          <h2>See what this would look like in your business.</h2>
          <p>Pick a time, or ask the chat assistant. It can book the demo from the conversation.</p>
          <DemoCta secondary="chat" secondaryLabel="Book through chat" />
        </div>
      </section>

      <Footer />

      <style>{`
        .fy-hero { padding: 72px 0 56px; }
        .fy-hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 64px; align-items: center; }
        .fy-hero h1 { font-size: clamp(40px, 4.6vw, 60px); max-width: 16ch; margin-bottom: 24px; }
        .fy-hero-lede { font-size: 20px; line-height: 1.6; color: var(--fyro-gray-mid); max-width: 36em; margin-bottom: 28px; }
        .fy-hero-photo { margin: 0; }
        .fy-hero-photo img { width: 100%; aspect-ratio: 4/5; object-fit: cover; object-position: center top; display: block; }
        .fy-hero-photo figcaption { display: flex; flex-direction: column; gap: 2px; padding-top: 14px; }
        .fy-hero-photo strong { font-size: 16px; }
        .fy-hero-photo span { font-size: 15px; color: var(--fyro-gray-mid); }

        .fy-band { border-top: 1px solid var(--fyro-border); border-bottom: 1px solid var(--fyro-border); background: var(--fyro-bg-section); }
        .fy-industries { display: flex; gap: 28px; align-items: baseline; flex-wrap: wrap; padding-top: 22px; padding-bottom: 22px; }
        .fy-industries p { margin: 0; color: var(--fyro-gray-mid); font-size: 15px; }
        .fy-industries ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 0; padding: 0; }
        .fy-industries li { font-weight: 600; }

        .fy-section { padding: 96px 0; }
        .fy-alt { background: var(--fyro-bg-section); }
        .fy-section-head { max-width: 720px; margin-bottom: 48px; }
        .fy-head-row { max-width: none; display: flex; justify-content: space-between; gap: 24px; align-items: flex-end; flex-wrap: wrap; }
        .fy-section h2, .fy-close h2, .fy-founder h2 { font-size: clamp(32px, 4vw, 46px); margin-bottom: 16px; }
        .fy-section-head p, .fy-founder p, .fy-close p { font-size: 19px; line-height: 1.6; color: var(--fyro-gray-mid); max-width: 40em; }
        .fy-h3 { font-size: 28px; margin-bottom: 18px; }

        .fy-service-list { display: grid; grid-template-columns: 1fr 1fr; gap: 0; border-top: 1px solid var(--fyro-border); }
        .fy-service-list article { padding: 32px 32px 32px 0; border-bottom: 1px solid var(--fyro-border); }
        .fy-service-list article:nth-child(odd) { padding-right: 40px; border-right: 1px solid var(--fyro-border); }
        .fy-service-list article:nth-child(even) { padding-left: 40px; }
        .fy-service-list h3 { font-size: 28px; margin-bottom: 8px; }
        .fy-service-lead { font-size: 18px; font-weight: 600; margin-bottom: 10px; }
        .fy-service-list p:last-child { color: var(--fyro-gray-mid); line-height: 1.6; }

        .fy-inline-cta { margin-top: 48px; padding-top: 32px; }
        .fy-inline-cta > p { font-size: 22px; font-family: var(--fyro-display); margin-bottom: 16px; }

        .fy-two { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 48px; align-items: start; }
        .fy-video { position: relative; aspect-ratio: 16/9; background: #111; overflow: hidden; }
        .fy-video video { width: 100%; height: 100%; display: block; object-fit: cover; }
        .fy-video-play { position: absolute; inset: 0; border: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; background: rgba(27,31,39,.28); color: #fff; font-weight: 600; }
        .fy-play-disc { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; background: var(--fyro-orange); color: var(--fyro-on-accent); }
        .fy-chapters { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--fyro-border); }
        .fy-chapters button { width: 100%; text-align: left; background: none; border: none; border-bottom: 1px solid var(--fyro-border); padding: 14px 0; font-size: 17px; color: var(--fyro-near-black); }
        .fy-chapters button[aria-current] { color: var(--fyro-accent-text); }

        .fy-work { border-top: 1px solid var(--fyro-border); }
        .fy-work-row { display: grid; grid-template-columns: 240px 1fr 1.3fr; gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--fyro-border); text-decoration: none; color: inherit; }
        .fy-work-row p { margin: 0; color: var(--fyro-gray-mid); font-size: 15px; }
        .fy-work-row h3 { font-size: 24px; margin: 0; }
        .fy-work-row span { color: var(--fyro-gray-mid); line-height: 1.55; }
        .fy-work-row:hover h3 { color: var(--fyro-accent-text); }

        .fy-founder { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 56px; align-items: center; }
        .fy-founder img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; }
        .fy-founder .fyro-link { margin-top: 18px; }

        .fy-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .fy-steps li { border-top: 1px solid var(--fyro-near-black); padding-top: 20px; }
        .fy-steps h3 { font-size: 26px; margin-bottom: 10px; }
        .fy-steps p { color: var(--fyro-gray-mid); line-height: 1.55; }

        .fy-close { padding: 88px 0; border-top: 1px solid var(--fyro-border); }
        .fy-close p { margin-bottom: 24px; }

        @media (max-width: 900px) {
          .fy-hero-grid, .fy-two, .fy-founder, .fy-service-list, .fy-steps, .fy-work-row { grid-template-columns: 1fr; }
          .fy-service-list article, .fy-service-list article:nth-child(odd), .fy-service-list article:nth-child(even) { padding: 28px 0; border-right: none; }
          .fy-hero-photo { max-width: 420px; }
          .fy-hero, .fy-section, .fy-close { padding-left: 0; padding-right: 0; }
          .fy-hero { padding-bottom: 96px; }
          .fy-hero h1 { font-size: 36px; max-width: none; }
          .fy-hero-grid, .fy-section > div, .fy-close > div, .fy-industries { padding-left: 20px; padding-right: 20px; }
        }
      `}</style>
    </div>
  );
}
