import { Link } from "wouter";
import { DEMO_OFFER } from "@/lib/offer";
import { openChat } from "@/lib/chat";

type DemoCtaProps = {
  primaryLabel?: string;
  secondary?: "chat" | "how" | "none";
  secondaryLabel?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
};

export default function DemoCta({
  primaryLabel = "Book a free demo",
  secondary = "none",
  secondaryLabel = "Chat with our AI agent",
  align = "start",
  tone = "light",
}: DemoCtaProps) {
  return (
    <div className={`fy-demo-cta fy-demo-cta-${align} fy-demo-cta-${tone}`}>
      <div className="fy-demo-cta-actions">
        <Link href="/contact" className="fyro-btn-primary fy-btn-lg">
          {primaryLabel}
        </Link>
        {secondary === "chat" && (
          <button type="button" onClick={() => openChat()} className="fyro-btn-outline fy-btn-lg">
            {secondaryLabel}
          </button>
        )}
        {secondary === "how" && (
          <Link href="/how-it-works" className="fyro-btn-outline fy-btn-lg">
            See how it works
          </Link>
        )}
      </div>
      <p className="fy-demo-offer">{DEMO_OFFER}</p>
    </div>
  );
}
