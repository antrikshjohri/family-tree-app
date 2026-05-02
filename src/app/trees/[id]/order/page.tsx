"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Book, CheckCircle, CreditCard, Truck } from "lucide-react";
import Link from "next/link";

export default function OrderPage() {
  const { id } = useParams();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate order processing
    setTimeout(() => {
      setLoading(false);
      setStep(3); // Success step
    }, 2000);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: "2rem 0 4rem", maxWidth: "800px" }}>
      <Link href={`/trees/${id}`} className="btn btn-ghost" style={{ marginBottom: "2rem", padding: "0.5rem 0" }}>
        <ArrowLeft size={18} /> Back to Tree
      </Link>

      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.5rem" }}>Order Your Heirloom</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>Bring your family history to life with a beautifully crafted physical book.</p>
      </div>

      {step === 1 && (
        <div className="glass-panel" style={{ padding: "3rem", display: "flex", gap: "3rem", alignItems: "center" }}>
          <div style={{ flex: 1, textAlign: "center" }}>
            <div style={{ 
              width: "200px", height: "260px", background: "linear-gradient(135deg, #2a2420, #161412)", 
              margin: "0 auto", borderRadius: "4px 12px 12px 4px", border: "1px solid var(--accent-gold)",
              boxShadow: "10px 10px 30px rgba(0,0,0,0.5)", position: "relative",
              display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column"
            }}>
              <Book size={48} color="var(--accent-gold)" style={{ marginBottom: "1rem" }} />
              <div style={{ fontFamily: "var(--font-serif)", color: "var(--accent-gold)", fontSize: "1.2rem", textAlign: "center", padding: "0 1rem" }}>
                The Chronicle
              </div>
              <div style={{ position: "absolute", left: "10px", top: 0, bottom: 0, width: "2px", background: "rgba(255,255,255,0.1)" }}></div>
            </div>
          </div>
          
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Premium Hardcover Edition</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem 0", display: "flex", flexDirection: "column", gap: "0.75rem", color: "var(--text-muted)" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><CheckCircle size={16} color="var(--success)" /> Genuine leather binding</li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><CheckCircle size={16} color="var(--success)" /> Gold foil stamped cover</li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><CheckCircle size={16} color="var(--success)" /> Archival quality acid-free paper</li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><CheckCircle size={16} color="var(--success)" /> Includes all member biographies</li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><CheckCircle size={16} color="var(--success)" /> Fold-out family tree poster</li>
            </ul>
            <div style={{ fontSize: "2rem", fontFamily: "var(--font-serif)", color: "var(--accent-gold)", marginBottom: "1.5rem" }}>
              $149.00
            </div>
            <button onClick={() => setStep(2)} className="btn btn-primary" style={{ width: "100%" }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="glass-panel" style={{ padding: "3rem" }}>
          <h2 style={{ marginBottom: "2rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Truck size={24} color="var(--accent-gold)" /> Shipping & Payment
          </h2>
          <form onSubmit={handleOrder} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label className="label">First Name</label>
                <input required className="input-field" placeholder="John" />
              </div>
              <div>
                <label className="label">Last Name</label>
                <input required className="input-field" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="label">Shipping Address</label>
              <input required className="input-field" placeholder="123 Heritage Way" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem" }}>
              <div>
                <label className="label">City</label>
                <input required className="input-field" placeholder="New York" />
              </div>
              <div>
                <label className="label">Zip Code</label>
                <input required className="input-field" placeholder="10001" />
              </div>
            </div>

            <div style={{ marginTop: "1rem", paddingTop: "2rem", borderTop: "1px solid var(--border-color)" }}>
              <h3 style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "1.2rem" }}>
                <CreditCard size={20} color="var(--accent-gold)" /> Payment Method
              </h3>
              <div>
                <label className="label">Card Number</label>
                <input required className="input-field" placeholder="•••• •••• •••• ••••" maxLength={19} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
                <div>
                  <label className="label">Expiry Date</label>
                  <input required className="input-field" placeholder="MM/YY" />
                </div>
                <div>
                  <label className="label">CVC</label>
                  <input required className="input-field" placeholder="123" />
                </div>
              </div>
            </div>

            <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
              <button type="button" onClick={() => setStep(1)} className="btn btn-secondary" style={{ flex: 1 }}>Back</button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={loading}>
                {loading ? "Processing..." : "Place Order • $149.00"}
              </button>
            </div>
          </form>
        </div>
      )}

      {step === 3 && (
        <div className="glass-panel animate-fade-in" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(22, 163, 74, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem" }}>
            <CheckCircle size={40} color="var(--success)" />
          </div>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Order Confirmed!</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "2rem", maxWidth: "400px", margin: "0 auto 2rem" }}>
            Your family heirloom is being crafted. You will receive an email with tracking information once it ships.
          </p>
          <button onClick={() => router.push(`/trees/${id}`)} className="btn btn-primary">
            Return to Family Tree
          </button>
        </div>
      )}
    </div>
  );
}
