import { DEMO_OFFER } from "@/lib/offer";

export default function OfferNote({ className }: { className?: string }) {
  return (
    <p className={className ?? "fy-demo-offer"} style={{ marginTop: 14 }}>
      {DEMO_OFFER}
    </p>
  );
}
