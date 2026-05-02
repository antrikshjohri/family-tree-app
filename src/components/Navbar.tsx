import Link from "next/link";
import { auth } from "@/auth";
import { Trees, LogOut, User as UserIcon } from "lucide-react";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav style={{ 
      padding: "1.5rem 0", 
      borderBottom: "1px solid var(--border-color)",
      backgroundColor: "rgba(22, 20, 18, 0.8)",
      backdropFilter: "blur(10px)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-main)" }}>
          <Trees size={28} color="var(--accent-gold)" />
          <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", fontWeight: 700, letterSpacing: "0.5px" }}>
            Ancestry Chronicle
          </span>
        </Link>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          {session ? (
            <>
              <Link href="/trees" className="btn btn-ghost">My Trees</Link>
              <div style={{ width: "1px", height: "24px", backgroundColor: "var(--border-color)" }}></div>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{session.user?.name}</span>
              <a href="/api/auth/signout" className="btn btn-secondary" style={{ padding: "0.5rem 1rem" }}>
                <LogOut size={16} /> Sign Out
              </a>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost">Log In</Link>
              <Link href="/register" className="btn btn-primary">
                <UserIcon size={18} /> Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
