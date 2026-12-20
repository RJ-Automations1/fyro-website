import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoCta from "@/components/DemoCta";

export default function NotFound() {
  return (
    <div style={{ background: "var(--fyro-bg)", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "10rem 2rem 6rem" }}>
        <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", marginBottom: 16 }}>This page isn&rsquo;t here.</h1>
        <p style={{ fontSize: "1.15rem", color: "var(--fyro-gray-mid)", lineHeight: 1.7, marginBottom: 28 }}>
          The link may be old, or the page may have moved. You can go back home or book a demo.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
          <Link href="/" className="fyro-btn-outline">Back to home</Link>
        </div>
        <DemoCta />
      </main>
      <Footer />
    </div>
  );
}
