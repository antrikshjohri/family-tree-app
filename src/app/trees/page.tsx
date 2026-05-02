"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, TreePine, Clock } from "lucide-react";

export default function TreesPage() {
  const [trees, setTrees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTreeName, setNewTreeName] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/trees")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return [];
        }
        return res.json();
      })
      .then((data) => {
        setTrees(data || []);
        setLoading(false);
      });
  }, [router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/trees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTreeName }),
    });

    if (res.ok) {
      const newTree = await res.json();
      router.push(`/trees/${newTree.id}`);
    }
  };

  if (loading) {
    return <div className="container" style={{ padding: "4rem 0", textAlign: "center" }}>Loading your legacy...</div>;
  }

  return (
    <div className="container animate-fade-in" style={{ padding: "4rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
        <div>
          <h1 style={{ fontSize: "2.5rem" }}>Your Family Trees</h1>
          <p style={{ color: "var(--text-muted)" }}>Manage and grow your family's history.</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="btn btn-primary">
          <Plus size={18} /> New Tree
        </button>
      </div>

      {showCreate && (
        <div className="glass-panel" style={{ padding: "2rem", marginBottom: "3rem" }}>
          <form onSubmit={handleCreate} style={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <label className="label">Tree Name</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g., The Smith Family" 
                value={newTreeName}
                onChange={(e) => setNewTreeName(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary">Create</button>
          </form>
        </div>
      )}

      {trees.length === 0 ? (
        <div className="glass-panel" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <TreePine size={48} color="var(--accent-gold)" style={{ margin: "0 auto 1rem", opacity: 0.5 }} />
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>No trees yet</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Start documenting your ancestry by creating your first tree.</p>
          <button onClick={() => setShowCreate(true)} className="btn btn-secondary">
            Create First Tree
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "2rem" }}>
          {trees.map((tree) => (
            <Link href={`/trees/${tree.id}`} key={tree.id}>
              <div className="glass-panel" style={{ padding: "2rem", transition: "transform 0.2s", cursor: "pointer", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(203,163,101,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent-gold)" }}>
                    <TreePine size={20} />
                  </div>
                  <h3 style={{ fontSize: "1.25rem", margin: 0 }}>{tree.name}</h3>
                </div>
                {tree.description && <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>{tree.description}</p>}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", fontSize: "0.8rem", marginTop: "auto" }}>
                  <Clock size={14} />
                  <span>Updated {new Date(tree.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
