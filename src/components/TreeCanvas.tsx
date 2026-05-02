"use client";

import { useState, useCallback, useEffect } from "react";
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MarkerType
} from "reactflow";
import "reactflow/dist/style.css";
import FamilyMemberNode from "./FamilyMemberNode";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const nodeTypes = {
  familyMember: FamilyMemberNode,
};

export default function TreeCanvas({ treeId, initialTreeData }: { treeId: string, initialTreeData: any }) {
  const router = useRouter();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({ firstName: "", lastName: "", gender: "M", parentId: "" });

  useEffect(() => {
    // Process initial data to nodes and edges
    if (!initialTreeData) return;

    const initialNodes: Node[] = initialTreeData.members.map((m: any, index: number) => ({
      id: m.id,
      type: "familyMember",
      position: { x: 250 + (index * 200), y: 100 + (index * 50) }, // Simplified layout
      data: m,
    }));

    const initialEdges: Edge[] = initialTreeData.relationships.map((r: any) => ({
      id: r.id,
      source: r.fromId,
      target: r.toId,
      type: "smoothstep",
      animated: true,
      style: { stroke: "var(--accent-gold)" },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: "var(--accent-gold)",
      },
    }));

    // Simple layout logic if empty
    if (initialNodes.length === 0) {
      initialNodes.push({
        id: "root-placeholder",
        type: "default",
        position: { x: window.innerWidth / 2 - 100, y: 50 },
        data: { label: "Click 'Add Member' to start" },
        style: { background: "var(--glass-bg)", color: "var(--text-main)", border: "1px dashed var(--accent-gold)" }
      });
    }

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialTreeData, setNodes, setEdges]);

  const onConnect = useCallback((params: Connection | Edge) => {
    setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: "var(--accent-gold)" } }, eds));
    // Here we would also call an API to save the relationship
  }, [setEdges]);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newMember, treeId }),
    });

    if (res.ok) {
      const addedMember = await res.json();
      
      const newNode: Node = {
        id: addedMember.id,
        type: "familyMember",
        position: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
        data: addedMember,
      };

      setNodes((nds) => nds.filter(n => n.id !== "root-placeholder").concat(newNode));

      if (newMember.parentId) {
        const newEdge: Edge = {
          id: `e-${newMember.parentId}-${addedMember.id}`,
          source: newMember.parentId,
          target: addedMember.id,
          type: "smoothstep",
          animated: true,
          style: { stroke: "var(--accent-gold)" },
          markerEnd: { type: MarkerType.ArrowClosed, color: "var(--accent-gold)" },
        };
        setEdges((eds) => eds.concat(newEdge));
      }

      setShowAddModal(false);
      setNewMember({ firstName: "", lastName: "", gender: "M", parentId: "" });
    }
  };

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (node.id !== "root-placeholder") {
      router.push(`/members/${node.id}`);
    }
  }, [router]);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)", position: "relative" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        style={{ background: "var(--bg-color)" }}
      >
        <Background color="var(--border-color)" gap={20} size={1} />
        <Controls />
      </ReactFlow>

      <div style={{ position: "absolute", top: "20px", right: "20px", zIndex: 10 }}>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Add Member
        </button>
      </div>

      {showAddModal && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.7)", zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div className="glass-panel animate-fade-in" style={{ padding: "2rem", width: "100%", maxWidth: "400px" }}>
            <h2 style={{ marginBottom: "1.5rem" }}>Add Family Member</h2>
            <form onSubmit={handleAddMember} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label className="label">First Name</label>
                <input className="input-field" value={newMember.firstName} onChange={e => setNewMember({...newMember, firstName: e.target.value})} required />
              </div>
              <div>
                <label className="label">Last Name</label>
                <input className="input-field" value={newMember.lastName} onChange={e => setNewMember({...newMember, lastName: e.target.value})} required />
              </div>
              <div>
                <label className="label">Parent (Optional)</label>
                <select className="input-field" value={newMember.parentId} onChange={e => setNewMember({...newMember, parentId: e.target.value})}>
                  <option value="">None (Root)</option>
                  {initialTreeData?.members.map((m: any) => (
                    <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save</button>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
