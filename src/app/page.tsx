import Link from "next/link";
import { ArrowRight, BookOpen, Users, Globe } from "lucide-react";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6rem", paddingBottom: "4rem" }}>
      {/* Hero Section */}
      <section style={{ 
        position: "relative", 
        padding: "8rem 0", 
        textAlign: "center",
        overflow: "hidden"
      }}>
        {/* Decorative Background Elements */}
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
          width: "800px", height: "800px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(203,163,101,0.1) 0%, rgba(22,20,18,0) 70%)",
          zIndex: -1
        }}></div>

        <div className="container animate-fade-in">
          <h1 style={{ fontSize: "4.5rem", maxWidth: "900px", margin: "0 auto 1.5rem" }}>
            Preserve Your Legacy For <span style={{ color: "var(--accent-gold)", fontStyle: "italic" }}>Generations</span>
          </h1>
          <p style={{ fontSize: "1.25rem", color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto 3rem" }}>
            Create detailed family trees, document rich life stories, and order physical heirloom books so your ancestors live on forever.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}>
            <Link href="/register" className="btn btn-primary" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
              Start Your Family Tree <ArrowRight size={20} />
            </Link>
            <Link href="/about" className="btn btn-secondary" style={{ fontSize: "1.1rem", padding: "1rem 2rem" }}>
              View Example
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <h2 style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "4rem" }}>Features that Honor Your Heritage</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          
          <div className="glass-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(203,163,101,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--accent-gold)" }}>
              <Users size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Interactive Family Tree</h3>
            <p style={{ color: "var(--text-muted)" }}>Visually map out your ancestry with our intuitive drag-and-drop builder. Add infinite generations and connections.</p>
          </div>

          <div className="glass-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(203,163,101,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--accent-gold)" }}>
              <Globe size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Rich Member Profiles</h3>
            <p style={{ color: "var(--text-muted)" }}>Record birthplaces, occupations, causes of death, and full biographies. Link social media so their digital footprint is preserved.</p>
          </div>

          <div className="glass-panel" style={{ padding: "2.5rem", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(203,163,101,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--accent-gold)" }}>
              <BookOpen size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Physical Heirloom Books</h3>
            <p style={{ color: "var(--text-muted)" }}>Order beautifully bound physical copies of your family tree and profiles to pass down through your family.</p>
          </div>

        </div>
      </section>
    </div>
  );
}
