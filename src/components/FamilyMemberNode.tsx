import { memo } from "react";
import { Handle, Position } from "reactflow";
import { User } from "lucide-react";

export default memo(({ data }: any) => {
  return (
    <div style={{
      background: "var(--glass-bg)",
      backdropFilter: "blur(12px)",
      border: "1px solid var(--border-color)",
      borderRadius: "var(--radius-lg)",
      padding: "1rem",
      minWidth: "180px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      boxShadow: "var(--shadow-subtle)",
      position: "relative"
    }}>
      <Handle type="target" position={Position.Top} style={{ background: "var(--accent-gold)", border: "none" }} />
      
      <div style={{
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        background: "rgba(203,163,101,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "0.75rem",
        overflow: "hidden"
      }}>
        {data.imageUrl ? (
          <img src={data.imageUrl} alt={data.firstName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <User size={28} color="var(--accent-gold)" />
        )}
      </div>

      <div style={{ textAlign: "center" }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--text-main)", fontWeight: 600 }}>
          {data.firstName} {data.lastName}
        </h3>
        {data.dob && (
          <p style={{ margin: "0.25rem 0 0", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {new Date(data.dob).getFullYear()} {data.dod ? `- ${new Date(data.dod).getFullYear()}` : ""}
          </p>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} style={{ background: "var(--accent-gold)", border: "none" }} />
    </div>
  );
});
