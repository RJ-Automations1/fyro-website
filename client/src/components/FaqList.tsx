import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="fy-faq">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.q} className="fy-faq-item">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                onClick={() => setOpen(expanded ? null : i)}
              >
                <span>{item.q}</span>
                <span aria-hidden="true">{expanded ? "–" : "+"}</span>
              </button>
            </h3>
            {expanded && (
              <p id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`}>
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
