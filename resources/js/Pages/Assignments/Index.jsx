import { useState, useRef, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { LayoutGrid, ListTodo, Loader, CircleCheck, Users, Plus, Zap, Search, Pencil, Trash2, Lightbulb, Calendar, Flame, TriangleAlert, Crown, Camera, X, Inbox, Image as ImageIcon } from "lucide-react";

const STATUS = {
    todo:        { label: "To Do",       color: "#52525B", bg: "#F4F4F5", dot: "#71717A" },
    in_progress: { label: "In Progress", color: "#800020", bg: "#F7E9ED", dot: "#800020" },
    done:        { label: "Done",        color: "#3F6B52", bg: "#EEF4F0", dot: "#3F6B52" },
    late:        { label: "Late",        color: "#B42318", bg: "#FEF1F0", dot: "#B42318" },
};

const PRIORITY = {
    low:    { label: "Low",    color: "#D4D4D8", ring: "transparent" },
    medium: { label: "Medium", color: "#A1A1AA", ring: "transparent" },
    high:   { label: "High",   color: "#800020", ring: "transparent" },
};

const TYPES = ["Essay", "Quiz", "Project", "Laporan", "Presentasi", "Praktikum", "Lainnya"];

const T = {
    primary: "#800020", accent: "#A0002A", primary3: "#5a0016",
    bg: "#FFFFFF", surface: "#FFFFFF", surfaceAlt: "#F7F4F5",
    border: "#E7E5E4", borderStr: "#D6D3D1",
    text: "#1a1a1a", textMid: "#57534E", textMute: "#8E8A87",
    inputBg: "#FAFAF9", cardShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

function Badge({ children, color, bg }) {
    return <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 20, background: bg || color + "18", color, letterSpacing: "0.04em" }}>{children}</span>;
}

function iStyle(extra = {}) {
    return {
        width: "100%", padding: "9px 12px", fontSize: 13, borderRadius: 8,
        border: `1.5px solid ${T.border}`, background: T.inputBg,
        color: T.text, outline: "none", boxSizing: "border-box", ...extra,
    };
}

// ── TEAM PANEL ───────────────────────────────────────────────
function TeamPanel({ teams, onClose }) {
    const [tab, setTab] = useState("list");
    const [teamName, setTeamName] = useState("");
    const [inviteCode, setInviteCode] = useState("");
    const [copied, setCopied] = useState(null);

    const createTeam = () => { if (!teamName.trim()) return; router.post(route("teams.store"), { name: teamName }, { preserveScroll: true, onFinish: () => { setTeamName(""); setTab("list"); } }); };
    const joinTeam = () => { if (!inviteCode.trim()) return; router.post(route("teams.join"), { invite_code: inviteCode }, { preserveScroll: true, onFinish: () => { setInviteCode(""); setTab("list"); } }); };
    const leaveTeam = (id) => { if (confirm("Leave from this team?")) router.delete(route("teams.leave", id), { preserveScroll: true }); };
    const deleteTeam = (id) => { if (confirm("Delete this team?")) router.delete(route("teams.destroy", id), { preserveScroll: true }); };
    const copyCode = (code) => { navigator.clipboard.writeText(code); setCopied(code); setTimeout(() => setCopied(null), 2000); };

    return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(7,89,133,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(6px)", padding: "16px" }} onClick={onClose}>
            <div style={{ background: "#fff", borderRadius: 22, padding: 24, width: "100%", maxWidth: 460, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(7,89,133,0.25)", border: `1.5px solid ${T.border}` }} onClick={e => e.stopPropagation()}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 11, background: `linear-gradient(135deg, ${T.primary}, ${T.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>👥</div>
                    <div><div style={{ fontSize: 17, fontWeight: 800, color: T.text }}>Team up!</div><div style={{ fontSize: 12, color: T.textMute }}>Bring your folks</div></div>
                </div>
                <div style={{ display: "flex", gap: 4, marginBottom: 18, background: T.surfaceAlt, borderRadius: 10, padding: 4 }}>
                    {[{ key: "list", label: "My Team" }, { key: "create", label: "Create" }, { key: "join", label: "Join" }].map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)} style={{ flex: 1, padding: "7px 0", borderRadius: 8, border: "none", fontSize: 12, fontWeight: 700, cursor: "pointer", background: tab === t.key ? "#fff" : "transparent", color: tab === t.key ? T.primary : T.textMid, boxShadow: tab === t.key ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all 0.15s" }}>{t.label}</button>
                    ))}
                </div>
                {tab === "list" && (
                    <div>
                        {teams.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "32px 0", color: T.textMute }}><div style={{ fontSize: 36, marginBottom: 10 }}>🏝️</div><div style={{ fontSize: 13 }}>No teams yet. Create or join one!</div></div>
                        ) : teams.map(team => (
                            <div key={team.id} style={{ marginBottom: 12, padding: 14, borderRadius: 12, border: `1.5px solid ${T.border}`, background: T.bg }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                                    <div><div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>{team.name}</div><div style={{ fontSize: 11, color: T.textMute, marginTop: 2 }}>{team.members.length} member</div></div>
                                    <div style={{ display: "flex", gap: 6 }}>
                                        {team.is_owner && <button onClick={() => deleteTeam(team.id)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, cursor: "pointer", fontWeight: 600, background: "#FEF2F2", color: "#EF4444", border: "1px solid #FECACA" }}>Delete</button>}
                                        {!team.is_owner && <button onClick={() => leaveTeam(team.id)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, cursor: "pointer", fontWeight: 600, background: T.surfaceAlt, color: T.textMid, border: `1px solid ${T.border}` }}>Leave</button>}
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#fff", borderRadius: 8, border: `1px dashed ${T.borderStr}` }}>
                                    <span style={{ fontSize: 11, color: T.textMute }}>Code:</span>
                                    <span style={{ fontSize: 14, fontWeight: 800, color: T.primary, letterSpacing: "0.15em", flex: 1 }}>{team.invite_code}</span>
                                    <button onClick={() => copyCode(team.invite_code)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 8, cursor: "pointer", fontWeight: 600, background: copied === team.invite_code ? "#ECFDF5" : T.surfaceAlt, color: copied === team.invite_code ? "#10B981" : T.primary, border: `1px solid ${T.border}` }}>{copied === team.invite_code ? "✓ Copied!" : "Copy"}</button>
                                </div>
                                <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
                                    {team.members.map(m => <span key={m.id} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: T.surfaceAlt, color: T.textMid, border: `1px solid ${T.border}` }}>{team.is_owner && m.id === team.owner_id ? "👑 " : ""}{m.name}</span>)}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {tab === "create" && (
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.07em" }}>Team Name</label>
                        <input placeholder="e.g. Study Group A" value={teamName} onChange={e => setTeamName(e.target.value)} onKeyDown={e => e.key === "Enter" && createTeam()} style={{ ...iStyle(), marginBottom: 16 }} />
                        <button onClick={createTeam} style={{ width: "100%", padding: 12, borderRadius: 10, background: `linear-gradient(135deg, ${T.primary}, ${T.accent})`, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Create</button>
                    </div>
                )}
                {tab === "join" && (
                    <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.07em" }}>Paste the code</label>
                        <input placeholder="Enter 6-letter code..." value={inviteCode} onChange={e => setInviteCode(e.target.value.toUpperCase())} onKeyDown={e => e.key === "Enter" && joinTeam()} style={{ ...iStyle({ textAlign: "center", fontSize: 20, fontWeight: 800, letterSpacing: "0.2em" }), marginBottom: 16 }} />
                        <button onClick={joinTeam} style={{ width: "100%", padding: 12, borderRadius: 10, background: `linear-gradient(135deg, ${T.primary}, ${T.accent})`, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Join</button>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── ASSIGNMENT CARD ───────────────────────────────────────────
function AssignmentCard({ item, selected, onSelect, teams }) {
    const daysLeft = item.deadline ? Math.ceil((new Date(item.deadline) - new Date()) / 86400000) : null;
    const statusInfo = STATUS[item.status];
    const priorityInfo = PRIORITY[item.priority];
    const teamInfo = teams.find(t => t.id === item.team_id);
    const [showEdit, setShowEdit] = useState(false);
    const [editForm, setEditForm] = useState({ title: item.title, subject: item.subject, lecturer: item.lecturer || "", status: item.status, priority: item.priority, type: item.type || "", deadline: item.deadline ? item.deadline.split("T")[0] : "", notes: item.notes || "", team_id: item.team_id || "" });

    const changeStatus = (status) => router.put(route("assignments.update", item.id), { status }, { preserveScroll: true });
    const deleteItem = () => { if (confirm(`Delete "${item.title}"?`)) router.delete(route("assignments.destroy", item.id), { preserveScroll: true }); };
    const submitEdit = () => router.put(route("assignments.update", item.id), editForm, { preserveScroll: true, onFinish: () => setShowEdit(false) });

    const dl = () => {
        if (!item.deadline) return { Icon: Calendar, text: "No deadline", color: T.textMute };
        if (item.status === "done") return { Icon: CircleCheck, text: "Done", color: "#10B981" };
        if (daysLeft < 0) return { Icon: TriangleAlert, text: "Overdue!", color: "#EF4444" };
        if (daysLeft === 0) return { Icon: Flame, text: "Due today!", color: "#F97316" };
        if (daysLeft <= 2) return { Icon: Zap, text: `${daysLeft} days left`, color: "#F97316" };
        return { Icon: Calendar, text: `${daysLeft} days left`, color: T.textMid };
    };
    const deadline = dl();

    return (
        <>
            <div onClick={() => onSelect(item.id)} style={{ background: T.surface, borderRadius: 18, border: `2px solid ${selected ? T.primary : T.border}`, boxShadow: selected ? `0 0 0 3px ${T.primary}18` : T.cardShadow, padding: "18px 18px 14px", cursor: "pointer", transition: "all 0.2s ease", width: "100%", boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 14, right: 14, width: 10, height: 10, borderRadius: "50%", background: priorityInfo.color, boxShadow: `0 0 0 3px ${priorityInfo.ring}` }} />
                {teamInfo && <div style={{ position: "absolute", top: 12, left: 18, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: T.surfaceAlt, color: T.primary, border: `1px solid ${T.border}` }}>👥 {teamInfo.name}</div>}
                <div style={{ marginTop: teamInfo ? 20 : 0 }}>
                    <div style={{ marginBottom: 10, paddingRight: 20 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: T.text, marginBottom: 3, textDecoration: item.status === "done" ? "line-through" : "none", opacity: item.status === "done" ? 0.55 : 1, lineHeight: 1.4 }}>{item.title}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: T.primary }}>{item.subject}</span>
                            {item.lecturer && <span style={{ fontSize: 11, color: T.textMute }}>· {item.lecturer}</span>}
                        </div>
                        {item.created_by && item.team_id && <div style={{ fontSize: 10, color: T.textMute, marginTop: 2 }}>by {item.created_by}</div>}
                        {item.attachment_url && (
                            <div style={{ marginBottom: 10 }}>
                                <img
                                    src={item.attachment_url}
                                    alt="lampiran"
                                    style={{ width: "100%", maxHeight: 140, objectFit: "cover", borderRadius: 10, border: `1.5px solid ${T.border}`, cursor: "pointer" }}
                                    onClick={(e) => { e.stopPropagation(); window.open(item.attachment_url, "_blank"); }}
                                />
                            </div>
                        )}
                    </div>
                    
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                        <Badge color={statusInfo.color} bg={statusInfo.bg}><span style={{ width: 5, height: 5, borderRadius: "50%", background: statusInfo.dot, display: "inline-block", marginRight: 4 }} />{statusInfo.label}</Badge>
                        {item.type && <Badge color="#52525B" bg="#F4F4F5">{item.type}</Badge>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: deadline.color }}>
                        <deadline.Icon size={14} />{deadline.text}
                    </div>
                    {daysLeft !== null && item.status !== "done" && (
                        <div style={{ height: 3, background: T.surfaceAlt, borderRadius: 4, marginTop: 8 }}>
                            <div style={{ height: "100%", width: `${Math.max(0, Math.min(100, 100 - (daysLeft / 14) * 100))}%`, background: daysLeft < 3 ? T.primary : "#A8A29E", borderRadius: 4, transition: "width 0.5s ease" }} />
                        </div>
                    )}
                </div>
                {selected && (
                    <div style={{ marginTop: 14, borderTop: `1px dashed ${T.border}`, paddingTop: 12 }} onClick={e => e.stopPropagation()}>
                        <div style={{ marginBottom: 10, padding: "10px 13px", borderRadius: 10, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.textMid, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}><Lightbulb size={14} /> {item.notes}</div>                                  <div style={{ fontSize: 10, fontWeight: 700, color: T.textMute, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Change Status</div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                            {Object.keys(STATUS).filter(s => s !== item.status).map(s => <button key={s} onClick={() => changeStatus(s)} style={{ fontSize: 11, padding: "5px 11px", borderRadius: 20, cursor: "pointer", fontWeight: 600, background: STATUS[s].bg, color: STATUS[s].color, border: `1px solid ${STATUS[s].dot}40` }}>→ {STATUS[s].label}</button>)}
                        </div>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                            <button onClick={() => setShowEdit(true)} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontWeight: 600, background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE" }}>✏️ Edit</button>
                            <button onClick={deleteItem} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontWeight: 600, background: "#FEF2F2", color: "#EF4444", border: "1px solid #FECACA" }}>🗑 Delete</button>
                        </div>
                    </div>
                )}
            </div>
            {showEdit && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(7,89,133,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(6px)", padding: "16px" }} onClick={() => setShowEdit(false)}>
                    <div style={{ background: "#fff", borderRadius: 22, padding: 24, width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(7,89,133,0.25)", border: `1.5px solid ${T.border}` }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ color: T.text, fontSize: 17, fontWeight: 800, margin: "0 0 20px" }}>✏️ Edit Assignment</h2>
                        {[{ key: "title", label: "Title", placeholder: "e.g. Case Analysis" }, { key: "subject", label: "Subject", placeholder: "e.g. Strategic Management" }, { key: "lecturer", label: "Lecturer", placeholder: "e.g. Prof. Budi" }, { key: "notes", label: "Notes", placeholder: "Instructions or notes..." }].map(({ key, label, placeholder }) => (
                            <div key={key} style={{ marginBottom: 12 }}>
                                <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</label>
                                <input placeholder={placeholder} value={editForm[key]} onChange={e => setEditForm(p => ({ ...p, [key]: e.target.value }))} style={iStyle()} />
                            </div>
                        ))}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                            {[{ key: "status", label: "Status", opts: Object.keys(STATUS).map(s => ({ v: s, l: STATUS[s].label })) }, { key: "priority", label: "Priority", opts: Object.keys(PRIORITY).map(p => ({ v: p, l: PRIORITY[p].label })) }, { key: "type", label: "Type", opts: [{ v: "", l: "-- Select --" }, ...TYPES.map(tp => ({ v: tp, l: tp }))] }].map(({ key, label, opts }) => (
                                <div key={key}>
                                    <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</label>
                                    <select value={editForm[key]} onChange={e => setEditForm(p => ({ ...p, [key]: e.target.value }))} style={iStyle()}>{opts.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
                                </div>
                            ))}
                            <div>
                                <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.07em" }}>Deadline</label>
                                <input type="date" value={editForm.deadline} onChange={e => setEditForm(p => ({ ...p, deadline: e.target.value }))} style={iStyle()} />
                            </div>
                        </div>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.07em" }}>Team (optional)</label>
                            <select value={editForm.team_id} onChange={e => setEditForm(p => ({ ...p, team_id: e.target.value }))} style={iStyle()}>
                                <option value="">-- Personal --</option>
                                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
                        <div style={{ display: "flex", gap: 10 }}>
                            <button onClick={() => setShowEdit(false)} style={{ flex: 1, padding: 11, borderRadius: 10, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.textMid, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Cancel</button>
                            <button onClick={submitEdit} style={{ flex: 2, padding: 11, borderRadius: 10, background: `linear-gradient(135deg, ${T.primary}, ${T.accent})`, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Save Changes</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

// ── ADD MODAL ─────────────────────────────────────────────────
function AddModal({ onClose, teams }) {
    const [form, setForm] = useState({ title: "", subject: "", lecturer: "", status: "todo", priority: "medium", type: "", deadline: "", notes: "", team_id: "", attachment: null });
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) { alert("File harus berupa gambar!"); return; }
        if (file.size > 2 * 1024 * 1024) { alert("Ukuran file maksimal 2MB!"); return; }
        setForm(p => ({ ...p, attachment: file }));
        const reader = new FileReader();
        reader.onload = ev => setPreview(ev.target.result);
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.subject.trim()) return;
        setLoading(true);
        router.post(route("assignments.store"), form, { onFinish: () => { setLoading(false); onClose(); }, preserveScroll: true, forceFormData: true });
    };
    return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(7,89,133,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(6px)", padding: "16px" }} onClick={onClose}>
            <div style={{ background: "#fff", borderRadius: 22, padding: "20px", width: "100%", maxWidth: 520, maxHeight: "80vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(7,89,133,0.25)" }} onClick={e => e.stopPropagation()}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                    <img src="/images/tugasbaru.gif" style={{ width: 32, height: 32 }} />
                    <div>
                        <h2 style={{ color: T.text, fontSize: 17, fontWeight: 800, margin: 0 }}>Add a new Assignment</h2>
                        <p style={{ color: T.textMute, fontSize: 12, margin: 0 }}>Mark it, do later.</p>
                    </div>
                </div>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label htmlFor="assignment-attachment" className="attachment-dropzone"
                            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, width: "100%", height: preview ? 160 : 110, borderRadius: 14, border: `2px dashed ${T.border}`, background: preview ? "transparent" : T.inputBg, cursor: "pointer", overflow: "hidden", position: "relative", transition: "border-color 0.15s" }}>
                            {preview ? (
                                <>
                                    <img src={preview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    <div className="attachment-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, opacity: 0, transition: "opacity 0.15s", color: "#fff", fontSize: 12, fontWeight: 700 }}>
                                        <span style={{ fontSize: 22 }}>📷</span>
                                        Ganti gambar
                                    </div>
                                    <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setPreview(null); setForm(p => ({ ...p, attachment: null })); }}
                                        style={{ position: "absolute", top: 8, right: 8, width: 26, height: 26, borderRadius: "50%", background: "rgba(0,0,0,0.5)", border: "none", color: "#fff", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>✕</button>
                                </>
                            ) : (
                                <>
                                    <span style={{ fontSize: 26, color: T.textMute }}>🖼️</span>
                                    <span style={{ fontSize: 13, fontWeight: 700, color: T.textMid }}>Tambahkan Cover / Lampiran</span>
                                    <span style={{ fontSize: 11, color: T.textMute }}>PNG, JPG — maks 2MB</span>
                                </>
                            )}
                            <input id="assignment-attachment" type="file" accept="image/*" onChange={handleFileChange} style={{ display: "none" }} />
                        </label>
                    </div>
                    {[{ key: "title", label: "Title *", placeholder: "e.g. Science" }, { key: "subject", label: "Subject *", placeholder: "e.g. Management" }, { key: "lecturer", label: "Lecturer", placeholder: "e.g. Prof. Dr. Siti Rahayu" }, { key: "notes", label: "Notes / Instructions", placeholder: "Task details, references..." }].map(({ key, label, placeholder }) => (
                        <div key={key} style={{ marginBottom: 8 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</label>
                            <input placeholder={placeholder} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={iStyle()} />
                        </div>
                    ))}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
                        {[{ key: "status", label: "Status", opts: Object.keys(STATUS).map(s => ({ v: s, l: STATUS[s].label })) }, { key: "priority", label: "Priority", opts: Object.keys(PRIORITY).map(p => ({ v: p, l: PRIORITY[p].label })) }, { key: "type", label: "Type", opts: [{ v: "", l: "-- Select --" }, ...TYPES.map(tp => ({ v: tp, l: tp }))] }].map(({ key, label, opts }) => (
                            <div key={key}>
                                <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</label>
                                <select value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} style={iStyle()}>{opts.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}</select>
                            </div>
                        ))}
                        <div>
                            <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>Deadline</label>
                            <input type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} style={iStyle()} />
                        </div>
                    </div>
                    {teams.length > 0 && (
                        <div style={{ marginBottom: 10 }}>
                            <label style={{ fontSize: 11, fontWeight: 700, color: T.textMid, display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.07em" }}>Assign to Team (optional)</label>
                            <select value={form.team_id} onChange={e => setForm(p => ({ ...p, team_id: e.target.value }))} style={iStyle()}>
                                <option value="">-- Personal --</option>
                                {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
                    )}
                    <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                        <button type="button" onClick={onClose} style={{ flex: 1, padding: 11, borderRadius: 11, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.textMid, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Cancel</button>
                        <button type="submit" disabled={loading} style={{ flex: 2, padding: 11, borderRadius: 11, background: `linear-gradient(135deg, ${T.primary}, ${T.accent})`, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.75 : 1 }}>
                            {loading ? "Saving..." : "Add Assignment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ── MOBILE BOTTOM NAV ─────────────────────────────────────────
function MobileBottomNav({ filterStatus, setFilterStatus, onAdd, list }) {
    const items = [
        { key: "all",         Icon: LayoutGrid,  label: "All",      count: list.length },
        { key: "todo",        Icon: ListTodo,    label: "To Do",    count: list.filter(d => d.status === "todo").length },
        { key: "in_progress", Icon: Loader,      label: "Progress", count: list.filter(d => d.status === "in_progress").length },
        { key: "done",        Icon: CircleCheck, label: "Done",     count: list.filter(d => d.status === "done").length },
    ];

    const btnStyle = (active) => ({
        flex: 1, height: "100%",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
        background: "none", border: "none", cursor: "pointer",
        color: active ? T.primary : T.textMute,
    });
    const labelStyle = { fontSize: 10, fontWeight: 700, letterSpacing: "0.02em", lineHeight: 1 };

    const renderItem = ({ key, Icon, label, count }) => {
        const active = filterStatus === key;
        return (
            <button key={key} onClick={() => setFilterStatus(key)} style={btnStyle(active)}>
                <span style={{ position: "relative", display: "flex" }}>
                    <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
                    {count > 0 && (
                        <span style={{
                            position: "absolute", top: -6, right: -11,
                            minWidth: 16, height: 16, padding: "0 4px", borderRadius: 8,
                            background: T.primary, color: "#fff",
                            fontSize: 9, fontWeight: 800,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>{count}</span>
                    )}
                </span>
                <span style={labelStyle}>{label}</span>
            </button>
        );
    };

    return (
        <div style={{
            position: "fixed", bottom: 0, left: 0, right: 0,
            height: 64, paddingBottom: "env(safe-area-inset-bottom, 0px)",
            background: "#fff", borderTop: `1px solid ${T.border}`,
            display: "flex", alignItems: "stretch",
            zIndex: 90, boxShadow: "0 -4px 20px rgba(128,0,32,0.08)",
        }}>
            {items.slice(0, 2).map(renderItem)}

        {/* Add: di tengah, sejajar */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <button onClick={onAdd} aria-label="Add assignment" style={{
                width: 44, height: 44, borderRadius: 12,
                background: T.primary, border: "none", color: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
            }}>
                <Plus size={22} strokeWidth={2.4} />
            </button>
        </div>

            {items.slice(2).map(renderItem)}
        </div>
    );
}

// ── PROFILE CARD (sidebar bottom-left, navigates to /profile) ──
function ProfileCard({ user }) {
    const initials = (user?.name || "?")
        .split(" ")
        .map(n => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <Link href={route("profile.edit")} className="profile-card-link"
            style={{ marginTop: "auto",  borderTop: `1px solid ${T.border}`, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", flexShrink: 0, overflow: "hidden", background: T.surfaceAlt, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${T.border}` }}>
                {user?.avatar_url ? (
                    <img src={user.avatar_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                    <span style={{ fontSize: 13, fontWeight: 800, color: T.primary }}>{initials}</span>
                )}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: T.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
                <div style={{ fontSize: 10, color: T.textMute, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.email}</div>
            </div>
            <span style={{ fontSize: 13, color: T.textMute, flexShrink: 0 }}>›</span>
        </Link>
    );
}

// ── MAIN PAGE ─────────────────────────────────────────────────
export default function Index({ assignments, teams, flash }) {
    const { auth } = usePage().props;
    const [selected, setSelected] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterTeam, setFilterTeam] = useState("all");
    const [showModal, setShowModal] = useState(false);
    const [showTeamPanel, setShowTeamPanel] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);
    const [search, setSearch] = useState("");

    const list = assignments || [];
    const teamList = teams || [];

    const filtered = list
        .filter(d => filterStatus === "all" || d.status === filterStatus)
        .filter(d => filterTeam === "all" || (filterTeam === "personal" ? !d.team_id : d.team_id === parseInt(filterTeam)))
        .filter(d => d.title.toLowerCase().includes(search.toLowerCase()) || d.subject.toLowerCase().includes(search.toLowerCase()) || (d.lecturer || "").toLowerCase().includes(search.toLowerCase()));

    const stats = { total: list.length, todo: list.filter(d => d.status === "todo").length, in_progress: list.filter(d => d.status === "in_progress").length, done: list.filter(d => d.status === "done").length, late: list.filter(d => d.status === "late").length };
    const urgent = list.filter(d => { if (d.status === "done") return false; const dl = d.deadline ? Math.ceil((new Date(d.deadline) - new Date()) / 86400000) : null; return dl !== null && dl <= 2; });
    const subjects = [...new Set(list.map(d => d.subject))];

    return (
        <AuthenticatedLayout>
            <Head title="CatatKerjakanNanti" />
            <style>{`
                * { box-sizing: border-box; margin: 0; padding: 0; }
                body { background: ${T.bg}; }
                ::-webkit-scrollbar { width: 5px; }
                ::-webkit-scrollbar-track { background: ${T.bg}; }
                ::-webkit-scrollbar-thumb { background: ${T.borderStr}; border-radius: 3px; }
                select option { background: #fff; color: ${T.text}; }
                .profile-avatar:hover .avatar-overlay { opacity: 1; }
                .profile-card-link:hover { background: ${T.surfaceAlt}; }
                .attachment-dropzone:hover { border-color: ${T.primary}; }
                .attachment-dropzone:hover .attachment-overlay { opacity: 1; }

                /* ── RESPONSIVE ── */
                .sidebar-desktop { display: flex; }
                .topbar-stats { display: flex; }
                .topbar-search { display: flex; }
                .mobile-bottom-nav { display: none; }
                .main-padding { padding: 28px 32px; }
                .card-grid { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }

                @media (max-width: 768px) {
                    .sidebar-desktop { display: none !important; }
                    .topbar-stats { display: none !important; }
                    .topbar-search { width: 100% !important; }
                    .mobile-bottom-nav { display: flex !important; }
                    .main-padding { padding: 16px 12px 90px !important; }
                    .card-grid { grid-template-columns: 1fr !important; }
                    .topbar-inner { flex-direction: column; height: auto !important; padding: 10px 16px !important; gap: 10px; }
                    .topbar-left { width: 100%; }
                    .topbar-right { width: 100%; justify-content: space-between !important; }
                    .team-label { display: none; }
                    .topbar-search { width: auto !important; flex: 1; }
                    .topbar-add-btn { display: none !important; }
                }

                @media (max-width: 480px) {
                    .topbar-logo-name { font-size: 15px !important; }
                    .card-grid { gap: 10px !important; }
                }
            `}</style>

            <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'Inter', system-ui, sans-serif" }}>
                {flash && <div style={{ position: "fixed", top: 80, right: 16, zIndex: 200, padding: "12px 18px", borderRadius: 12, background: "#ECFDF5", border: "1.5px solid #6EE7B7", fontSize: 13, fontWeight: 600, color: "#065F46", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", maxWidth: "calc(100vw - 32px)" }}>✅ {flash}</div>}

                {/* TOPBAR */}
                <div style={{ background: "#fff", borderBottom: `1px solid ${T.border}`, padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 12px rgba(128,0,32,0.08)" }} className="topbar-inner">
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }} className="topbar-left">
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img src="/images/logoA.jpg" style={{ width: 34, height: 34, objectFit: "contain" }} />
                            <div>
                                <div className="topbar-logo-name" style={{ fontSize: 17, fontWeight: 900, color: 'black', letterSpacing: "-0.03em", lineHeight: 1 }}>awfulnotes</div>
                                <div style={{ fontSize: 10, color: T.primary, fontWeight: 600, letterSpacing: "0.05em" }}>LAZY COLLEGERS SOCIETY</div>
                            </div>
                        </div>
                        <div style={{ width: 1, height: 28, background: T.border }} className="topbar-stats" />
                        <div style={{ display: "flex", gap: 12 }} className="topbar-stats">
                            {[{ label: "Total", value: stats.total, color: T.text }, { label: "To Do", value: stats.todo, color: "black" }, { label: "Progress", value: stats.in_progress, color: "black" }, { label: "Done", value: stats.done, color: "black" }, { label: "Late", value: stats.late, color: "#EF4444" }].map(s => (
                                <div key={s.label} style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                                    <span style={{ fontSize: 20, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</span>
                                    <span style={{ fontSize: 10, color: T.textMute, fontWeight: 600 }}>{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }} className="topbar-right">
                        <div className="topbar-search" style={{ position: "relative", width: 200, flex: 1, minWidth: 0 }}>
                            <Search size={15} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: T.textMute, pointerEvents: "none" }} />
                            <input
                                placeholder="Search..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ width: "100%", padding: "8px 14px 8px 36px", border: `1.5px solid ${T.border}`, borderRadius: 22, fontSize: 12, color: T.text, outline: "none", background: T.bg }}
                            />
                        </div>
                        <button onClick={() => setShowTeamPanel(true)} className="topbar-team-btn" style={{ padding: "9px 14px", borderRadius: 12, border: `1.5px solid ${T.border}`, background: "#fff", color: T.primary, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
                            <Users size={16} /> <span className="team-label">Collegemate</span> {teamList.length > 0 && <span style={{ background: T.primary, color: "#fff", borderRadius: 18, fontSize: 11, padding: "1px 6px" }}>{teamList.length}</span>}
                        </button>
                        <button onClick={() => setShowModal(true)} className="topbar-add-btn" style={{ padding: "9px 18px", borderRadius: 12, background: T.primary, border: "none", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
                            <Plus size={16} /> Add Assignment
                        </button>
                    </div>
                </div>

                <div style={{ display: "flex" }}>
                    {/* SIDEBAR - desktop only */}
                    <div className="sidebar-desktop" style={{ width: 200, flexShrink: 0, background: "#fff", borderRight: `1px solid ${T.border}`, minHeight: "calc(100vh - 64px)", padding: "20px 0", flexDirection: "column" }}>
                        <div style={{ padding: "0 16px 10px", fontSize: 10, fontWeight: 800, color: 'black', textTransform: "uppercase", letterSpacing: "0.12em" }}>Status</div>
                        {[{ key: "all", label: "All", count: list.length, color: T.primary }, ...Object.keys(STATUS).map(k => ({ key: k, label: STATUS[k].label, count: list.filter(d => d.status === k).length, color: STATUS[k].color }))].map(item => (
                            <button key={item.key} onClick={() => setFilterStatus(item.key)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "9px 16px", background: filterStatus === item.key ? T.surfaceAlt : "transparent", border: "none", borderLeft: `3px solid ${filterStatus === item.key ? item.color : "transparent"}`, color: filterStatus === item.key ? T.text : T.textMid, fontSize: 13, cursor: "pointer", textAlign: "left", fontWeight: filterStatus === item.key ? 700 : 400, transition: "all 0.12s" }}>
                                <span>{item.label}</span>
                                <span style={{ fontSize: 11, background: filterStatus === item.key ? item.color + "20" : T.surfaceAlt, color: filterStatus === item.key ? item.color : T.textMute, padding: "1px 8px", borderRadius: 10, fontWeight: 600 }}>{item.count}</span>
                            </button>
                        ))}
                        {teamList.length > 0 && (
                            <>
                                <div style={{ margin: "20px 16px 10px", borderTop: `1px solid ${T.border}`, paddingTop: 16, fontSize: 10, fontWeight: 800, color: 'black', textTransform: "uppercase", letterSpacing: "0.12em" }}>Team</div>
                                {[{ key: "all", label: "All", color: T.primary }, { key: "personal", label: "Personal", color: "#64748B" }, ...teamList.map(t => ({ key: String(t.id), label: t.name, color: T.primary }))].map(item => (
                                    <button key={item.key} onClick={() => setFilterTeam(item.key)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "8px 16px", background: filterTeam === item.key ? T.surfaceAlt : "transparent", border: "none", borderLeft: `3px solid ${filterTeam === item.key ? item.color : "transparent"}`, color: filterTeam === item.key ? T.text : T.textMid, fontSize: 13, cursor: "pointer", textAlign: "left", fontWeight: filterTeam === item.key ? 700 : 400 }}>
                                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: item.color, flexShrink: 0 }} />{item.label}
                                    </button>
                                ))}
                            </>
                        )}
                        {subjects.length > 0 && (
                            <>
                                <div style={{ margin: "20px 16px 10px", borderTop: `1px solid ${T.border}`, paddingTop: 16, fontSize: 10, fontWeight: 800, color: 'black', textTransform: "uppercase", letterSpacing: "0.12em" }}>Subject</div>
                                {subjects.map(s => (
                                    <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 16px", fontSize: 12, color: T.textMid }}>
                                        <span style={{ display: "flex", alignItems: "center", gap: 7 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: T.primary, flexShrink: 0 }} />{s}</span>
                                        <span style={{ fontSize: 11, color: T.textMute }}>{list.filter(d => d.subject === s).length}</span>
                                    </div>
                                ))}
                            </>
                        )}
                        <ProfileCard user={auth?.user} />
                    </div>

                    {/* MAIN */}
                    <div className="main-padding" style={{ flex: 1, minWidth: 0 }}>
                        {urgent.length > 0 && (
                            <div style={{ marginBottom: 20, padding: "12px 16px", borderRadius: 14, background: "linear-gradient(135deg, #FFF7ED, #FEF3C7)", border: "1.5px solid #FDE68A", display: "flex", alignItems: "center", gap: 10 }}>
                                <Zap size={20} color="#B45309" style={{ flexShrink: 0 }} />
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: "#92400E" }}>{urgent.length} assignment due in 2 days!</div>
                                    <div style={{ fontSize: 12, color: "#B45309", marginTop: 2 }}>{urgent.map(u => u.title).join(", ")}</div>
                                </div>
                            </div>
                        )}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <div>
                                <h2 style={{ fontSize: 18, fontWeight: 800, color: T.text, margin: 0 }}>{filterStatus === "all" ? "All Assignments" : STATUS[filterStatus]?.label}</h2>
                                <p style={{ fontSize: 12, color: T.textMute, marginTop: 3 }}>{filtered.length} assignment found</p>
                            </div>
                        </div>
                        <div className="card-grid" style={{ display: "grid", gap: 14, alignItems: "start" }}>
                            {filtered.map(item => <AssignmentCard key={item.id} item={item} teams={teamList} selected={selected === item.id} onSelect={id => setSelected(selected === id ? null : id)} />)}
                            {filtered.length === 0 && (
                                <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 20px" }}>
                                    <div style={{ fontSize: 44, marginBottom: 12 }}>📭</div>
                                    <div style={{ fontSize: 16, fontWeight: 700, color: 'maroon', marginBottom: 6 }}>Free time!</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {showModal && <AddModal onClose={() => setShowModal(false)} teams={teamList} />}
            {showTeamPanel && <TeamPanel teams={teamList} onClose={() => setShowTeamPanel(false)} />}

        {/* Mobile bottom nav */}
        <div className="mobile-bottom-nav">
            <MobileBottomNav filterStatus={filterStatus} setFilterStatus={setFilterStatus} onAdd={() => setShowModal(true)} list={list} />
        </div>
        </AuthenticatedLayout>
    );
}

