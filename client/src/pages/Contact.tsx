/**
 * FYRO CONTACT PAGE
 * 15-minute free demo intake form.
 * Left: form fields. Right: calendar slot picker that books to Google Calendar.
 */
import { useEffect, useState, useCallback } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, DEMO_OFFER } from "@/lib/offer";

type AvailSlot = { label: string; startISO: string; available: boolean };

function etTodayParts() {
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day, iso };
}

function ymd(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDateLong(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function weekdayOf(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay();
}

function nextBusinessDay(fromIso: string) {
  const [year, month, day] = fromIso.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day + 1, 12));
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() + 1);
  return ymd(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

function MiniCalendar({ selected, onSelect }: { selected: string; onSelect: (d: string) => void }) {
  const today = etTodayParts();
  const [view, setView] = useState(() => {
    const [year, month] = selected.split("-").map(Number);
    return { year, month };
  });

  const firstDay = new Date(Date.UTC(view.year, view.month - 1, 1, 12)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(view.year, view.month, 0, 12)).getUTCDate();
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dayNames = ["Su","Mo","Tu","We","Th","Fr","Sa"];

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const shiftMonth = (delta: number) => {
    const next = new Date(Date.UTC(view.year, view.month - 1 + delta, 1, 12));
    setView({ year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 });
  };

  return (
    <div style={{ padding: "1rem 1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shiftMonth(-1)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "0.25rem", color: "var(--fyro-gray-mid)", display: "flex", alignItems: "center" }}
        >
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-near-black)" }}>
          {monthNames[view.month - 1]} {view.year}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shiftMonth(1)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "0.25rem", color: "var(--fyro-gray-mid)", display: "flex", alignItems: "center" }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px", marginBottom: "4px" }}>
        {dayNames.map((d) => (
          <div key={d} style={{ textAlign: "center", fontFamily: "var(--fyro-font)", fontSize: "0.85rem", color: "var(--fyro-gray-light)", padding: "2px 0" }}>{d}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px" }}>
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} />;
          const dateStr = ymd(view.year, view.month, day);
          const isToday = dateStr === today.iso;
          const isPast = dateStr < today.iso;
          const isSelected = dateStr === selected;
          const isWeekend = weekdayOf(dateStr) === 0 || weekdayOf(dateStr) === 6;
          const disabled = isPast || isWeekend;
          return (
            <button
              key={dateStr}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={formatDateLong(dateStr)}
              onClick={() => !disabled && onSelect(dateStr)}
              style={{
                fontFamily: "var(--fyro-font)",
                fontSize: "0.85rem",
                width: "100%",
                aspectRatio: "1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "6px",
                border: isToday ? "1px solid var(--fyro-orange)" : "1px solid transparent",
                background: isSelected ? "var(--fyro-orange)" : "transparent",
                color: isSelected ? "var(--fyro-on-accent)" : disabled ? "var(--fyro-gray-light)" : "var(--fyro-near-black)",
                cursor: disabled ? "default" : "pointer",
                opacity: disabled ? 0.35 : 1,
              }}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BookingSidebar({
  onSlotSelected,
  selectedSlot,
}: {
  onSlotSelected: (slot: { label: string; startISO: string; date: string } | null) => void;
  selectedSlot: { label: string; startISO: string; date: string } | null;
}) {
  const [selectedDate, setSelectedDate] = useState(() => nextBusinessDay(etTodayParts().iso));
  const [slots, setSlots] = useState<AvailSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailability = useCallback(async (date: string) => {
    setLoading(true);
    setError(null);
    setSlots([]);
    onSlotSelected(null);
    try {
      const res = await fetch(`/api/availability?date=${date}`);
      const data = (await res.json().catch(() => ({}))) as { slots?: AvailSlot[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not load availability.");
      setSlots(data.slots ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load availability. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [onSlotSelected]);

  useEffect(() => {
    fetchAvailability(selectedDate);
  }, [selectedDate, fetchAvailability]);

  const availableSlots = slots.filter((s) => s.available);

  return (
    <div
      style={{
        background: "var(--fyro-panel)",
        border: "1px solid var(--fyro-border)",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--fyro-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Calendar size={14} color="var(--fyro-orange)" />
          <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-accent-text)", fontWeight: 600 }}>
            Pick a time
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.8rem", color: "var(--fyro-gray-mid)" }}>Weekdays, Eastern Time</span>
        </div>
      </div>

      <div style={{ padding: "0.9rem 1.5rem", borderBottom: "1px solid var(--fyro-border)", display: "flex", alignItems: "center", gap: "0.5rem", background: "var(--fyro-bg)" }}>
        <Clock size={13} color="var(--fyro-gray-mid)" />
        <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", color: "var(--fyro-gray-mid)" }}>
          15-minute free demo
        </span>
      </div>

      <div style={{ borderBottom: "1px solid var(--fyro-border)" }}>
        <MiniCalendar
          selected={selectedDate}
          onSelect={(d) => {
            setSelectedDate(d);
          }}
        />
      </div>

      <div style={{ padding: "1.25rem 1.5rem", minHeight: 120 }}>
        <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", color: "var(--fyro-gray-dark)", marginBottom: "0.85rem" }}>
          {formatDateLong(selectedDate)}
        </div>

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--fyro-gray-mid)" }}>
            <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
            <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem" }}>Loading availability…</span>
          </div>
        )}

        {error && !loading && (
          <div>
            <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-accent-text)", marginBottom: 8 }}>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {availableSlots.length === 0 ? (
              <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-gray-mid)" }}>
                No available slots on this day. Please select another date.
              </p>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {availableSlots.map((slot) => {
                  const isChosen = selectedSlot?.startISO === slot.startISO;
                  return (
                    <button
                      key={slot.startISO}
                      type="button"
                      onClick={() =>
                        onSlotSelected({
                          label: slot.label,
                          startISO: slot.startISO,
                          date: formatDateLong(selectedDate),
                        })
                      }
                      style={{
                        fontFamily: "var(--fyro-font)",
                        fontSize: "0.85rem",
                        color: isChosen ? "var(--fyro-on-accent)" : "var(--fyro-near-black)",
                        background: isChosen ? "var(--fyro-orange)" : "var(--fyro-bg)",
                        border: isChosen ? "1px solid var(--fyro-orange)" : "1px solid var(--fyro-border)",
                        borderRadius: "6px",
                        padding: "0.4rem 0.7rem",
                        cursor: "pointer",
                      }}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {selectedSlot && (
        <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid var(--fyro-border)", background: "rgba(34,197,94,0.10)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <CheckCircle2 size={14} color="#16a34a" />
            <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", color: "#166534", fontWeight: 600 }}>
              {selectedSlot.label} · {selectedSlot.date}
            </span>
          </div>
          <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.85rem", color: "#166534", margin: "0.25rem 0 0" }}>
            Slot selected. Fill out the form and submit to confirm.
          </p>
        </div>
      )}

      <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid var(--fyro-border)", background: "var(--fyro-bg)" }}>
        <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.8rem", color: "var(--fyro-gray-light)", margin: 0 }}>
          Times shown in Eastern Time. Selecting a slot holds it only after you submit the form.
        </p>
      </div>
    </div>
  );
}

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [submitted, setSubmitted] = useState(false);
  const [invited, setInvited] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ label: string; startISO: string; date: string } | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    companySize: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setSubmitError("Please select a time slot from the calendar before submitting.");
      return;
    }
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          slotStartISO: selectedSlot.startISO,
          slotLabel: selectedSlot.label,
          slotDate: selectedSlot.date,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; invited?: boolean };
      if (!res.ok) {
        throw new Error(data.error || "Booking failed. Please try again.");
      }
      setInvited(data.invited !== false);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const sectionStyle = { maxWidth: 1200, margin: "0 auto", padding: "0 2.5rem" };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    fontFamily: "var(--fyro-font)",
    fontSize: "1rem",
    color: "var(--fyro-near-black)",
    background: "var(--fyro-panel)",
    border: "1px solid var(--fyro-border)",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    outline: "none",
    appearance: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--fyro-font)",
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "var(--fyro-gray-dark)",
    marginBottom: "0.5rem",
  };

  return (
    <div style={{ background: "var(--fyro-bg)", minHeight: "100vh" }}>
      <Navbar />

      <section style={{ paddingTop: 0, background: "var(--fyro-bg)" }}>
        <div style={{ ...sectionStyle, padding: "4.5rem 2.5rem 2.5rem", textAlign: "center" }}>
          <h1
            style={{
              fontFamily: "var(--fyro-font)",
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 800,
              color: "var(--fyro-near-black)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              maxWidth: 720,
              margin: "0 auto 1.25rem",
            }}
          >
            Book a demo call.
          </h1>
          <p
            style={{
              fontFamily: "var(--fyro-font)",
              fontSize: "1.15rem",
              color: "var(--fyro-gray-mid)",
              lineHeight: 1.7,
              maxWidth: 560,
              margin: "0 auto 1rem",
            }}
          >
            Pick a time, fill in a few details, and the call goes on our calendar.
            Fifteen minutes, built around your business.
          </p>
          <p style={{ fontFamily: "var(--fyro-font)", fontSize: "1.05rem", color: "var(--fyro-accent-text)", maxWidth: 560, margin: "0 auto" }}>
            {DEMO_OFFER}
          </p>
        </div>
      </section>

      <section style={{ padding: "0 0 7rem", background: "var(--fyro-bg)", borderTop: "1px solid var(--fyro-border)" }}>
        <div
          style={{
            ...sectionStyle,
            display: "grid",
            gridTemplateColumns: "1fr 400px",
            gap: "4rem",
            paddingTop: "3rem",
          }}
          id="contact-grid"
        >
          <div>
            {submitted ? (
              <div
                style={{
                  padding: "3.5rem",
                  background: "var(--fyro-panel)",
                  border: "1px solid var(--fyro-border)",
                  borderRadius: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "var(--fyro-orange)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.5rem",
                  }}
                >
                  <CheckCircle2 size={24} color="var(--fyro-on-accent)" />
                </div>
                <h2 style={{ fontFamily: "var(--fyro-font)", fontSize: "1.6rem", fontWeight: 700, color: "var(--fyro-near-black)", marginBottom: "0.75rem" }}>
                  You're booked.
                </h2>
                <p style={{ fontFamily: "var(--fyro-font)", fontSize: "1rem", color: "var(--fyro-gray-mid)", lineHeight: 1.7, maxWidth: 420, margin: "0 auto 0.5rem" }}>
                  Your 15-minute free demo has been added to our calendar.
                  {selectedSlot && (
                    <><br /><strong>{selectedSlot.label} · {selectedSlot.date}</strong></>
                  )}
                </p>
                <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-gray-light)", marginBottom: "2rem" }}>
                  {invited
                    ? <>Check <strong>{form.email}</strong> for a calendar invite. Talk soon.</>
                    : <>RJ will follow up at <strong>{form.email}</strong> with the details. Talk soon.</>}
                </p>
                <Link href="/" className="fyro-btn-outline">
                  Back to home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                {selectedSlot ? (
                  <div style={{ padding: "0.85rem 1.25rem", background: "rgba(34,197,94,0.10)", border: "1px solid rgba(34,197,94,0.35)", borderRadius: "8px", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <CheckCircle2 size={16} color="#16a34a" />
                    <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "#166534", fontWeight: 600 }}>
                      {selectedSlot.label} · {selectedSlot.date} (ET)
                    </span>
                  </div>
                ) : (
                  <div style={{ padding: "0.85rem 1.25rem", background: "var(--fyro-panel)", border: "1px solid var(--fyro-border)", borderRadius: "8px", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <Calendar size={15} color="var(--fyro-gray-mid)" />
                    <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-gray-mid)" }}>
                      Select a time slot from the calendar
                    </span>
                  </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }} id="form-row-1">
                  <div>
                    <label htmlFor="name" style={labelStyle}>Full name *</label>
                    <input id="name" type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Smith" style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="email" style={labelStyle}>Work email *</label>
                    <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jane@company.com" style={inputStyle} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }} id="form-row-2">
                  <div>
                    <label htmlFor="phone" style={labelStyle}>Phone number *</label>
                    <input id="phone" type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="company" style={labelStyle}>Company name *</label>
                    <input id="company" type="text" name="company" required value={form.company} onChange={handleChange} placeholder="Acme Corp" style={inputStyle} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }} id="form-row-3">
                  <div>
                    <label htmlFor="industry" style={labelStyle}>Industry *</label>
                    <input id="industry" type="text" name="industry" required value={form.industry} onChange={handleChange} placeholder="Government contracting, consulting..." style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="companySize" style={labelStyle}>Team size</label>
                    <select id="companySize" name="companySize" value={form.companySize} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }}>
                      <option value="">Select team size</option>
                      <option value="1-5">1–5 employees</option>
                      <option value="6-20">6–20 employees</option>
                      <option value="21-50">21–50 employees</option>
                      <option value="51-200">51–200 employees</option>
                      <option value="200+">200+ employees</option>
                    </select>
                  </div>
                </div>

                {submitError && (
                  <div role="alert" style={{ padding: "0.85rem 1.25rem", background: "rgba(244,63,94,0.10)", border: "1px solid #fecdd3", borderRadius: "8px", fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "#9F1239" }}>
                    {submitError}
                  </div>
                )}

                <div style={{ paddingTop: "0.5rem" }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="fyro-btn-primary"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "1rem", padding: "0.9rem 2.25rem", opacity: submitting ? 0.7 : 1, cursor: submitting ? "not-allowed" : "pointer" }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />
                        Booking your call…
                      </>
                    ) : (
                      <>Book my free demo</>
                    )}
                  </button>
                  <p style={{ fontFamily: "var(--fyro-font)", fontSize: "0.85rem", color: "var(--fyro-gray-light)", marginTop: "0.85rem" }}>
                    No spam, no commitment. Your slot is reserved the moment the booking succeeds.
                  </p>
                </div>
              </form>
            )}
          </div>

          <div id="contact-sidebar">
            <div style={{ position: "sticky", top: 88 }}>
              <BookingSidebar onSlotSelected={setSelectedSlot} selectedSlot={selectedSlot} />
            </div>
          </div>
        </div>

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @media (max-width: 900px) {
            #contact-cards { grid-template-columns: 1fr !important; }
            #contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
            #contact-sidebar { order: -1; }
          }
          @media (max-width: 560px) {
            #form-row-1, #form-row-2, #form-row-3 { grid-template-columns: 1fr !important; }
            [role="alert"] { padding-right: 4.5rem !important; }
          }
        `}</style>

        <div style={{ ...sectionStyle, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.75rem", marginTop: "3rem" }} id="contact-cards">
          <div style={{ background: "var(--fyro-panel)", border: "1px solid var(--fyro-border)", borderRadius: "12px", padding: "1.75rem" }}>
            <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-accent-text)", marginBottom: "1.25rem", fontWeight: 600 }}>
              What happens next
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { step: "1", title: "Pick a time and submit", body: "Select an open slot and fill in your details." },
                { step: "2", title: "Calendar confirmation", body: "Your call is booked on our calendar. If an invite can be sent, it goes to your email." },
                { step: "3", title: "Free demo", body: "We talk through your business, your team, and your goals." },
                { step: "4", title: "What we would build", body: "If it's a fit, we walk you through the agent or workflow, including the 10 hours of free work going into 2027." },
              ].map((s) => (
                <div key={s.step} style={{ display: "flex", gap: "0.85rem" }}>
                  <span style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", color: "var(--fyro-accent-text)", flexShrink: 0, paddingTop: "0.1rem" }}>
                    {s.step}
                  </span>
                  <div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", fontWeight: 600, color: "var(--fyro-near-black)", marginBottom: "0.2rem" }}>
                      {s.title}
                    </div>
                    <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.9rem", color: "var(--fyro-gray-mid)", lineHeight: 1.6 }}>
                      {s.body}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "var(--fyro-panel)", border: "1px solid var(--fyro-border)", borderRadius: "12px", padding: "1.5rem 1.75rem" }}>
            <div style={{ fontFamily: "var(--fyro-font)", fontSize: "0.95rem", color: "var(--fyro-accent-text)", marginBottom: "1rem", fontWeight: 600 }}>
              Reach us directly
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href={CONTACT_PHONE_HREF} style={{ color: "var(--fyro-near-black)", textDecoration: "none", fontFamily: "var(--fyro-font)", fontSize: "1rem", fontWeight: 500 }}>
                {CONTACT_PHONE}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--fyro-near-black)", textDecoration: "none", fontFamily: "var(--fyro-font)", fontSize: "1rem", fontWeight: 500 }}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
