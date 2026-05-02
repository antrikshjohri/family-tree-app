"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import TreeCanvas from "@/components/TreeCanvas";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TreePage() {
  const { id } = useParams();
  const router = useRouter();
  const [treeData, setTreeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/trees/${id}`)
      .then((res) => {
        if (res.status === 401) router.push("/login");
        if (res.status === 404) router.push("/trees");
        return res.json();
      })
      .then((data) => {
        setTreeData(data);
        setLoading(false);
      });
  }, [id, router]);

  if (loading) {
    return <div className="container" style={{ padding: "4rem 0", textAlign: "center" }}>Loading canvas...</div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 80px)" }}>
      <div style={{ 
        padding: "1rem 2rem", 
        borderBottom: "1px solid var(--border-color)", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        backgroundColor: "rgba(22, 20, 18, 0.9)",
        zIndex: 10
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link href="/trees" className="btn btn-ghost" style={{ padding: "0.5rem" }}>
            <ArrowLeft size={20} />
          </Link>
          <h2 style={{ fontSize: "1.25rem", margin: 0 }}>{treeData.name}</h2>
        </div>
        <Link href={`/trees/${id}/order`} className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
          Order Physical Copy
        </Link>
      </div>
      
      <div style={{ flex: 1, position: "relative" }}>
        <TreeCanvas treeId={id as string} initialTreeData={treeData} />
      </div>
    </div>
  );
}
