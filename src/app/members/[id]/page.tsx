"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Save, Edit3, User, MapPin, Briefcase, HeartPulse, Link as LinkIcon, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function MemberProfile() {
  const { id } = useParams();
  const router = useRouter();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [socials, setSocials] = useState<any>({});

  useEffect(() => {
    fetch(`/api/members/${id}`)
      .then((res) => {
        if (res.status === 401) router.push("/login");
        return res.json();
      })
      .then((data) => {
        setMember(data);
        setFormData({
          ...data,
          dob: data.dob ? new Date(data.dob).toISOString().split('T')[0] : "",
          dod: data.dod ? new Date(data.dod).toISOString().split('T')[0] : "",
        });
        setSocials(data.socialLinks ? JSON.parse(data.socialLinks) : {});
        setLoading(false);
      });
  }, [id, router]);

  const handleSave = async () => {
    const payload = {
      ...formData,
      socialLinks: socials
    };

    const res = await fetch(`/api/members/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const updated = await res.json();
      setMember(updated);
      setIsEditing(false);
    }
  };

  if (loading) return <div className="container" style={{ padding: "4rem 0", textAlign: "center" }}>Loading Profile...</div>;

  return (
    <div className="container animate-fade-in" style={{ padding: "2rem 0 4rem" }}>
      <Link href={`/trees/${member.treeId}`} className="btn btn-ghost" style={{ marginBottom: "2rem", padding: "0.5rem 0" }}>
        <ArrowLeft size={18} /> Back to Tree
      </Link>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "3rem" }}>
        
        {/* Left Column: Image & Basic Info */}
        <div>
          <div className="glass-panel" style={{ padding: "2rem", textAlign: "center", position: "relative" }}>
            <button 
              onClick={() => setIsEditing(!isEditing)} 
              className="btn btn-secondary" 
              style={{ position: "absolute", top: "1rem", right: "1rem", padding: "0.5rem", borderRadius: "50%" }}
            >
              <Edit3 size={16} />
            </button>
            
            <div style={{
              width: "150px", height: "150px", borderRadius: "50%",
              background: "rgba(203,163,101,0.1)", margin: "0 auto 1.5rem",
              display: "flex", alignItems: "center", justifyContent: "center",
              overflow: "hidden"
            }}>
              <User size={64} color="var(--accent-gold)" />
            </div>

            {isEditing ? (
              <div style={{ display: "flex", gap: "0.5rem", flexDirection: "column" }}>
                <input className="input-field" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} placeholder="First Name" />
                <input className="input-field" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} placeholder="Last Name" />
              </div>
            ) : (
              <>
                <h1 style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>{member.firstName} {member.lastName}</h1>
                <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>
                  {member.dob ? new Date(member.dob).getFullYear() : "Unknown"} - {member.dod ? new Date(member.dod).getFullYear() : "Present"}
                </p>
              </>
            )}

            {/* Social Links */}
            <div style={{ marginTop: "2rem", paddingTop: "2rem", borderTop: "1px solid var(--border-color)" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                <LinkIcon size={16} /> Digital Footprint
              </h3>
              
              {isEditing ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <input className="input-field" placeholder="Instagram URL" value={socials.instagram || ""} onChange={e => setSocials({...socials, instagram: e.target.value})} />
                  <input className="input-field" placeholder="Facebook URL" value={socials.facebook || ""} onChange={e => setSocials({...socials, facebook: e.target.value})} />
                  <input className="input-field" placeholder="Twitter/X URL" value={socials.twitter || ""} onChange={e => setSocials({...socials, twitter: e.target.value})} />
                </div>
              ) : (
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                  {socials.instagram && <a href={socials.instagram} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}><ExternalLink size={14} /> Instagram</a>}
                  {socials.facebook && <a href={socials.facebook} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}><ExternalLink size={14} /> Facebook</a>}
                  {socials.twitter && <a href={socials.twitter} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}><ExternalLink size={14} /> X/Twitter</a>}
                  {!socials.instagram && !socials.facebook && !socials.twitter && <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No links added.</span>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Bio */}
        <div className="glass-panel" style={{ padding: "3rem" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "2rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "1rem" }}>Life Story</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2.5rem" }}>
            
            {/* Details */}
            <div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                <MapPin size={20} color="var(--accent-gold)" style={{ marginTop: "4px" }} />
                <div style={{ flex: 1 }}>
                  <span className="label">Birthplace</span>
                  {isEditing ? (
                    <input className="input-field" value={formData.birthplace || ""} onChange={e => setFormData({...formData, birthplace: e.target.value})} />
                  ) : (
                    <span style={{ fontSize: "1.1rem" }}>{member.birthplace || "Unknown"}</span>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <HeartPulse size={20} color="var(--accent-gold)" style={{ marginTop: "4px" }} />
                <div style={{ flex: 1 }}>
                  <span className="label">Cause of Death</span>
                  {isEditing ? (
                    <input className="input-field" value={formData.causeOfDeath || ""} onChange={e => setFormData({...formData, causeOfDeath: e.target.value})} />
                  ) : (
                    <span style={{ fontSize: "1.1rem" }}>{member.causeOfDeath || "N/A"}</span>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                <Briefcase size={20} color="var(--accent-gold)" style={{ marginTop: "4px" }} />
                <div style={{ flex: 1 }}>
                  <span className="label">Occupation</span>
                  {isEditing ? (
                    <input className="input-field" value={formData.occupation || ""} onChange={e => setFormData({...formData, occupation: e.target.value})} />
                  ) : (
                    <span style={{ fontSize: "1.1rem" }}>{member.occupation || "Unknown"}</span>
                  )}
                </div>
              </div>

              {isEditing && (
                <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                  <div style={{ flex: 1 }}>
                    <span className="label">Date of Birth</span>
                    <input type="date" className="input-field" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <span className="label">Date of Death</span>
                    <input type="date" className="input-field" value={formData.dod} onChange={e => setFormData({...formData, dod: e.target.value})} />
                  </div>
                </div>
              )}
            </div>

          </div>

          <div>
            <span className="label" style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Biography</span>
            {isEditing ? (
              <textarea 
                className="input-field" 
                rows={8}
                value={formData.bio || ""} 
                onChange={e => setFormData({...formData, bio: e.target.value})}
                placeholder="Write the life story..."
              />
            ) : (
              <p style={{ fontSize: "1.1rem", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                {member.bio || "No biography available yet. Document their story to preserve it for future generations."}
              </p>
            )}
          </div>

          {isEditing && (
            <div style={{ marginTop: "2rem", display: "flex", justifyContent: "flex-end" }}>
              <button onClick={handleSave} className="btn btn-primary">
                <Save size={18} /> Save Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
