import { useState, useEffect } from "react";

const INITIAL_DATA = {
  tickets: [
    { id: "TK-001", title: "كاميرا خارجية لا تعمل", client: "مجمع الرياض التجاري", clientPhone: "0534112233", locationUrl: "https://maps.google.com/?q=مجمع+الرياض+التجاري+حائل", priority: "عالية", status: "مفتوح", tech: "فهد الزهراني", service: "صيانة كاميرات", date: "2026-05-10", notes: "كاميرا المدخل الرئيسي متوقفة", warranty: true, visitFee: 0, feePaid: false },
    { id: "TK-002", title: "انقطاع في تسجيل NVR", client: "مستودع الأمانة", clientPhone: "0507865432", locationUrl: "https://maps.google.com/?q=مستودع+الأمانة+حائل", priority: "حرجة", status: "قيد التنفيذ", tech: "محمد العتيبي", service: "أنظمة تسجيل", date: "2026-05-11", notes: "الجهاز لا يسجل منذ 3 أيام", warranty: false, visitFee: 250, feePaid: false },
    { id: "TK-003", title: "صيانة دورية — 16 كاميرا", client: "فندق النخيل", clientPhone: "0512398765", locationUrl: "https://maps.google.com/?q=فندق+النخيل+حائل", priority: "عادية", status: "مغلق", tech: "خالد الغامدي", service: "صيانة دورية", date: "2026-05-09", notes: "تمت الصيانة بنجاح", warranty: true, visitFee: 0, feePaid: false },
    { id: "TK-004", title: "ضبط زوايا الكاميرات", client: "مدرسة الأندلس", clientPhone: "0555741236", locationUrl: "https://maps.google.com/?q=مدرسة+الأندلس+حائل", priority: "عادية", status: "مفتوح", tech: "سعد الشمري", service: "ضبط وتركيب", date: "2026-05-12", notes: "", warranty: false, visitFee: 150, feePaid: true },
    { id: "TK-005", title: "كاميرا PTZ لا تتحرك", client: "مصنع الجزيرة", clientPhone: "0509871234", locationUrl: "https://maps.google.com/?q=مصنع+الجزيرة+حائل", priority: "عالية", status: "قيد التنفيذ", tech: "فهد الزهراني", service: "صيانة كاميرات", date: "2026-05-12", notes: "موتور الحركة معطوب", warranty: true, visitFee: 0, feePaid: false },
    { id: "TK-006", title: "صورة ضبابية — كاميرات داخلية", client: "بنك الرياض — فرع حائل", clientPhone: "0544332211", locationUrl: "https://maps.google.com/?q=بنك+الرياض+حائل", priority: "عالية", status: "مفتوح", tech: "محمد العتيبي", service: "جودة الصورة", date: "2026-05-13", notes: "", warranty: false, visitFee: 200, feePaid: false },
  ],
  deals: [
    { id: "DL-001", client: "مجمع الفردوس التجاري", value: 38000, stage: "عرض أسعار", contact: "عبدالله المطيري", prob: "35%", date: "2026-05-01" },
    { id: "DL-002", client: "مصنع الجزيرة للبتروكيماويات", value: 145000, stage: "تفاوض", contact: "سعد الغامدي", prob: "70%", date: "2026-04-28" },
    { id: "DL-003", client: "مجمع سكني الياسمين", value: 22000, stage: "إغلاق", contact: "فيصل القحطاني", prob: "90%", date: "2026-05-05" },
    { id: "DL-004", client: "مستشفى الأمل — حائل", value: 185000, stage: "عرض أسعار", contact: "د. منيرة الشهري", prob: "25%", date: "2026-05-10" },
    { id: "DL-005", client: "برج المكتب التجاري", value: 67000, stage: "تفاوض", contact: "وليد الحربي", prob: "60%", date: "2026-04-20" },
    { id: "DL-006", client: "بلدية حائل — مشروع المراقبة", value: 320000, stage: "عرض أسعار", contact: "م. تركي السبيعي", prob: "45%", date: "2026-05-12" },
  ],
  tasks: [
    { id: "TS-001", title: "متابعة عرض مصنع الجزيرة", owner: "المدير", due: "2026-05-14", priority: "عالية", status: "معلق", ref: "DL-002" },
    { id: "TS-002", title: "إرسال فاتورة فندق النخيل", owner: "المحاسب", due: "2026-05-13", priority: "عادية", status: "منجز", ref: "TK-003" },
    { id: "TS-003", title: "جدولة زيارة صيانة مجمع الرياض", owner: "فهد الزهراني", due: "2026-05-15", priority: "عالية", status: "معلق", ref: "TK-001" },
    { id: "TS-004", title: "تحضير عرض مستشفى الأمل", owner: "فريق المبيعات", due: "2026-05-16", priority: "حرجة", status: "معلق", ref: "DL-004" },
    { id: "TS-005", title: "توقيع عقد مجمع الياسمين", owner: "المدير", due: "2026-05-13", priority: "عادية", status: "معلق", ref: "DL-003" },
    { id: "TS-006", title: "تقديم ملف بلدية حائل", owner: "فريق المبيعات", due: "2026-05-17", priority: "حرجة", status: "معلق", ref: "DL-006" },
  ],
  technicians: [
    { id: "TC-001", name: "فهد الزهراني", specialty: "كاميرات IP & PTZ", phone: "0501234567", status: "مشغول" },
    { id: "TC-002", name: "محمد العتيبي", specialty: "أنظمة NVR/DVR", phone: "0507654321", status: "مشغول" },
    { id: "TC-003", name: "خالد الغامدي", specialty: "تمديدات وكابلات", phone: "0509876543", status: "متاح" },
    { id: "TC-004", name: "سعد الشمري", specialty: "ضبط وبرمجة الأنظمة", phone: "0503456789", status: "متاح" },
    { id: "TC-005", name: "عمر الحربي", specialty: "كاميرات حرارية ونقطية", phone: "0506543210", status: "متاح" },
  ],
  clients: [
    { id: "CL-001", name: "مجمع الرياض التجاري", type: "مجمع تجاري", contact: "محمد الشمري", phone: "0534112233", city: "حائل" },
    { id: "CL-002", name: "مستودع الأمانة", type: "مستودع", contact: "عبدالرحمن النمر", phone: "0507865432", city: "حائل" },
    { id: "CL-003", name: "فندق النخيل", type: "فندق", contact: "سلطان الفهد", phone: "0512398765", city: "حائل" },
    { id: "CL-004", name: "مصنع الجزيرة للبتروكيماويات", type: "مصنع", contact: "سعد الغامدي", phone: "0509871234", city: "حائل" },
    { id: "CL-005", name: "مجمع سكني الياسمين", type: "سكني", contact: "فيصل القحطاني", phone: "0505555555", city: "حائل" },
    { id: "CL-006", name: "مستشفى الأمل", type: "مستشفى", contact: "د. منيرة الشهري", phone: "0506666666", city: "حائل" },
    { id: "CL-007", name: "مدرسة الأندلس", type: "مدرسة", contact: "أحمد الدوسري", phone: "0555741236", city: "حائل" },
    { id: "CL-008", name: "بنك الرياض — فرع حائل", type: "بنك", contact: "م. نواف الرشيد", phone: "0544332211", city: "حائل" },
  ],
};

// ── Constants ─────────────────────────────────────────────
const PRIORITY_COLOR = { "حرجة": "#ef4444", "عالية": "#f97316", "عادية": "#22c55e" };
const STATUS_COLOR = {
  "مفتوح": { bg: "#fef3c7", text: "#92400e" },
  "قيد التنفيذ": { bg: "#dbeafe", text: "#1e40af" },
  "مغلق": { bg: "#dcfce7", text: "#166534" },
  "معلق": { bg: "#fef3c7", text: "#92400e" },
  "منجز": { bg: "#dcfce7", text: "#166534" },
  "متاح": { bg: "#dcfce7", text: "#166534" },
  "مشغول": { bg: "#fee2e2", text: "#991b1b" },
};
const STAGE_COLOR = { "عرض أسعار": "#60a5fa", "تفاوض": "#f59e0b", "إغلاق": "#10b981" };
const SERVICES = ["صيانة كاميرات", "أنظمة تسجيل", "صيانة دورية", "ضبط وتركيب", "جودة الصورة", "كاميرات حرارية", "تمديدات وكابلات"];
const NAV = [
  { key: "dashboard", label: "الرئيسية", icon: "🏠" },
  { key: "tickets", label: "البلاغات", icon: "📷" },
  { key: "deals", label: "الصفقات", icon: "💼" },
  { key: "tasks", label: "المهام", icon: "✅" },
  { key: "technicians", label: "الفنيون", icon: "🔌" },
  { key: "clients", label: "العملاء", icon: "🏢" },
];

// ── Shared UI ─────────────────────────────────────────────
const inp = { width: "100%", padding: "9px 12px", borderRadius: 9, border: "1.5px solid #e2e8f0", fontFamily: "inherit", fontSize: 13, color: "#1e293b", outline: "none", boxSizing: "border-box", background: "#fafafa" };

function Badge({ label }) {
  const s = STATUS_COLOR[label] || { bg: "#f3f4f6", text: "#374151" };
  return <span style={{ background: s.bg, color: s.text, borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>;
}
function Dot({ p }) {
  return <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: PRIORITY_COLOR[p] || "#9ca3af", flexShrink: 0 }} />;
}
function Card({ children, style }) {
  return <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 6px #0001", padding: "18px 20px", ...style }}>{children}</div>;
}
function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 6px #0001", borderTop: `4px solid ${color}`, flex: 1, minWidth: 120 }}>
      <div style={{ fontSize: 26, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 3 }}>{sub}</div>}
    </div>
  );
}
function Field({ label, children }) {
  return <div style={{ marginBottom: 13 }}><div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", marginBottom: 5 }}>{label}</div>{children}</div>;
}

// ── Toast ─────────────────────────────────────────────────
function Toast({ msg, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "#1e293b", color: "#fff", padding: "12px 28px", borderRadius: 14, fontWeight: 700, fontSize: 14, zIndex: 9999, boxShadow: "0 4px 20px #0003" }}>
      ✅ {msg}
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#0007", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 18, padding: "26px 26px 20px", width: 540, maxWidth: "95vw", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 8px 40px #0004" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1e293b" }}>{title}</div>
          <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 30, height: 30, cursor: "pointer", fontSize: 15 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ModalActions({ onClose, onSave, saveLabel = "💾 حفظ" }) {
  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
      <button onClick={onClose} style={{ padding: "9px 20px", borderRadius: 9, border: "1.5px solid #e2e8f0", background: "#fff", fontFamily: "inherit", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#64748b" }}>إلغاء</button>
      <button onClick={onSave} style={{ padding: "9px 22px", borderRadius: 9, border: "none", background: "#3b82f6", color: "#fff", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{saveLabel}</button>
    </div>
  );
}

// ── Client Modal ─────────────────────────────────────────
const CLIENT_TYPES = ["مجمع تجاري","مستودع","فندق","مصنع","سكني","مستشفى","مدرسة","بنك","شركة","أفراد","حكومي","أخرى"];

function ClientModal({ onClose, onSave, initial }) {
  const blank = { name: "", type: "شركة", contact: "", phone: "", city: "حائل" };
  const [f, setF] = useState(initial || blank);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const save = () => {
    if (!f.name.trim() || !f.contact.trim() || !f.phone.trim()) return alert("يرجى ملء: الاسم، جهة الاتصال، رقم الجوال");
    onSave(f);
  };
  return (
    <Modal title={initial ? "✏️ تعديل العميل" : "➕ إضافة عميل جديد"} onClose={onClose}>
      <Field label="اسم العميل / الجهة *">
        <input style={inp} value={f.name} onChange={e => set("name", e.target.value)} placeholder="مثال: مجمع النور التجاري" />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
        <Field label="نوع العميل">
          <select style={inp} value={f.type} onChange={e => set("type", e.target.value)}>
            {CLIENT_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="المدينة">
          <input style={inp} value={f.city} onChange={e => set("city", e.target.value)} placeholder="حائل" />
        </Field>
        <Field label="جهة الاتصال (الاسم) *">
          <input style={inp} value={f.contact} onChange={e => set("contact", e.target.value)} placeholder="اسم المسؤول" />
        </Field>
        <Field label="رقم الجوال *">
          <input style={inp} value={f.phone} onChange={e => set("phone", e.target.value)} placeholder="05XXXXXXXX" />
        </Field>
      </div>
      <ModalActions onClose={onClose} onSave={save} saveLabel="💾 حفظ العميل" />
    </Modal>
  );
}

// ── Add / Edit Ticket Modal ───────────────────────────────
function TicketModal({ initial, onClose, onSave, onAddClient, technicians, clients }) {
  const today = new Date().toISOString().split("T")[0];
  const blank = { title: "", client: "", clientPhone: "", locationUrl: "", priority: "عادية", status: "مفتوح", tech: "", service: SERVICES[0], date: today, notes: "", warranty: true, visitFee: 0, feePaid: false };
  const [f, setF] = useState(initial || blank);
  const [showNewClient, setShowNewClient] = useState(false);
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));

  const pickClient = (name) => {
    const c = clients.find(c => c.name === name);
    setF(p => ({ ...p, client: name, clientPhone: c?.phone || p.clientPhone, locationUrl: c ? `https://maps.google.com/?q=${encodeURIComponent(c.name + " " + c.city)}` : p.locationUrl }));
  };

  const handleNewClient = (nc) => {
    onAddClient(nc);
    setF(p => ({ ...p, client: nc.name, clientPhone: nc.phone, locationUrl: `https://maps.google.com/?q=${encodeURIComponent(nc.name + " " + nc.city)}` }));
    setShowNewClient(false);
  };

  const save = () => {
    if (!f.title.trim() || !f.client || !f.tech) return alert("يرجى ملء: العنوان، العميل، الفني");
    onSave(f);
  };

  return (
    <>
      {showNewClient && <ClientModal onClose={() => setShowNewClient(false)} onSave={handleNewClient} />}
      <Modal title={initial ? "✏️ تعديل البلاغ" : "➕ بلاغ جديد"} onClose={onClose}>
        <Field label="عنوان البلاغ *">
          <input style={inp} value={f.title} onChange={e => set("title", e.target.value)} placeholder="مثال: كاميرا خارجية لا تعمل" />
        </Field>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
          <Field label="العميل *">
            <div style={{ display: "flex", gap: 6 }}>
              <select style={{ ...inp, flex: 1 }} value={f.client} onChange={e => pickClient(e.target.value)}>
                <option value="">-- اختر عميل --</option>
                {clients.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
              <button onClick={() => setShowNewClient(true)} title="إضافة عميل جديد" style={{ padding: "0 11px", borderRadius: 9, border: "1.5px solid #3b82f6", background: "#eff6ff", color: "#2563eb", fontWeight: 800, fontSize: 18, cursor: "pointer", flexShrink: 0 }}>＋</button>
            </div>
          </Field>
          <Field label="جوال العميل">
            <input style={inp} value={f.clientPhone} onChange={e => set("clientPhone", e.target.value)} placeholder="05XXXXXXXX" />
          </Field>
        <Field label="الفني *">
          <select style={inp} value={f.tech} onChange={e => set("tech", e.target.value)}>
            <option value="">-- اختر --</option>
            {technicians.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        </Field>
        <Field label="نوع الخدمة">
          <select style={inp} value={f.service} onChange={e => set("service", e.target.value)}>
            {SERVICES.map(s => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="الأولوية">
          <select style={inp} value={f.priority} onChange={e => set("priority", e.target.value)}>
            {["عادية", "عالية", "حرجة"].map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="الحالة">
          <select style={inp} value={f.status} onChange={e => set("status", e.target.value)}>
            {["مفتوح", "قيد التنفيذ", "مغلق"].map(s => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="التاريخ">
          <input type="date" style={inp} value={f.date} onChange={e => set("date", e.target.value)} />
        </Field>
        <Field label="رابط الموقع">
          <input style={inp} value={f.locationUrl} onChange={e => set("locationUrl", e.target.value)} placeholder="https://maps.google.com/..." />
        </Field>
        <div style={{ gridColumn: "1/-1" }}>
          <Field label="ملاحظات">
            <textarea style={{ ...inp, height: 60, resize: "none" }} value={f.notes} onChange={e => set("notes", e.target.value)} />
          </Field>
        </div>
      </div>

      {/* Warranty */}
      <div style={{ background: "#f8fafc", borderRadius: 12, padding: "14px", marginBottom: 4 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b", marginBottom: 10 }}>🛡️ حالة الضمان</div>
        <div style={{ display: "flex", gap: 10, marginBottom: f.warranty ? 0 : 12 }}>
          {[true, false].map(v => (
            <button key={String(v)} onClick={() => set("warranty", v)} style={{ flex: 1, padding: "9px", borderRadius: 10, border: `2px solid ${f.warranty === v ? (v ? "#22c55e" : "#ef4444") : "#e2e8f0"}`, background: f.warranty === v ? (v ? "#f0fdf4" : "#fff7f7") : "#fff", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer", color: f.warranty === v ? (v ? "#166534" : "#991b1b") : "#64748b" }}>
              {v ? "🛡️ تحت الضمان" : "💳 بدون ضمان"}
            </button>
          ))}
        </div>
        {!f.warranty && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px", marginTop: 12 }}>
            <Field label="قيمة الزيارة (ريال)">
              <input type="number" style={inp} value={f.visitFee} onChange={e => set("visitFee", Number(e.target.value))} min="0" />
            </Field>
            <Field label="حالة القبض">
              <select style={inp} value={f.feePaid ? "1" : "0"} onChange={e => set("feePaid", e.target.value === "1")}>
                <option value="0">⏳ لم يُقبض بعد</option>
                <option value="1">✓ تم القبض</option>
              </select>
            </Field>
          </div>
        )}
      </div>
      <ModalActions onClose={onClose} onSave={save} />
    </Modal>
    </>
  );
}

// ── Add Task Modal ────────────────────────────────────────
function TaskModal({ onClose, onSave }) {
  const today = new Date().toISOString().split("T")[0];
  const [f, setF] = useState({ title: "", owner: "", due: today, priority: "عادية", status: "معلق", ref: "" });
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const save = () => { if (!f.title.trim() || !f.owner.trim()) return alert("يرجى ملء العنوان والمسؤول"); onSave(f); };
  return (
    <Modal title="➕ مهمة جديدة" onClose={onClose}>
      <Field label="عنوان المهمة *"><input style={inp} value={f.title} onChange={e => set("title", e.target.value)} placeholder="مثال: متابعة عرض أسعار العميل" /></Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 14px" }}>
        <Field label="المسؤول *"><input style={inp} value={f.owner} onChange={e => set("owner", e.target.value)} /></Field>
        <Field label="تاريخ الاستحقاق"><input type="date" style={inp} value={f.due} onChange={e => set("due", e.target.value)} /></Field>
        <Field label="الأولوية">
          <select style={inp} value={f.priority} onChange={e => set("priority", e.target.value)}>
            {["عادية", "عالية", "حرجة"].map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="مرتبط بـ"><input style={inp} value={f.ref} onChange={e => set("ref", e.target.value)} placeholder="TK-001 أو DL-002" /></Field>
      </div>
      <ModalActions onClose={onClose} onSave={save} />
    </Modal>
  );
}

// ── Dashboard ─────────────────────────────────────────────
function Dashboard({ data }) {
  const open = data.tickets.filter(t => t.status === "مفتوح").length;
  const inProg = data.tickets.filter(t => t.status === "قيد التنفيذ").length;
  const pending = data.tasks.filter(t => t.status === "معلق").length;
  const avail = data.technicians.filter(t => t.status === "متاح").length;
  const dealsVal = data.deals.reduce((s, d) => s + d.value, 0);
  const unpaid = data.tickets.filter(t => !t.warranty && !t.feePaid && t.status !== "مفتوح");
  const unpaidTotal = unpaid.reduce((s, t) => s + t.visitFee, 0);

  return (
    <div>
      <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b", marginBottom: 18 }}>📷 لوحة التحكم — SecuraCam</div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
        <StatCard label="بلاغات مفتوحة" value={open} sub="تحتاج متابعة" color="#ef4444" />
        <StatCard label="قيد التنفيذ" value={inProg} sub="الفنيون في الميدان" color="#f59e0b" />
        <StatCard label="مهام معلقة" value={pending} sub="بانتظار التنفيذ" color="#8b5cf6" />
        <StatCard label="فنيون متاحون" value={avail} sub={`من ${data.technicians.length}`} color="#10b981" />
        <StatCard label="قيمة الصفقات" value={`${(dealsVal / 1000).toFixed(0)}k`} sub="ريال سعودي" color="#3b82f6" />
        <StatCard label="غير مقبوض" value={unpaidTotal} sub="ريال — زيارات معلقة" color="#dc2626" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 12, fontSize: 14 }}>📷 آخر البلاغات</div>
          {data.tickets.slice(0, 5).map(t => (
            <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{t.title}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{t.client} · {t.date}</div>
              </div>
              <Badge label={t.status} />
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 12, fontSize: 14 }}>💼 مسار الصفقات</div>
          {["عرض أسعار", "تفاوض", "إغلاق"].map(stage => {
            const items = data.deals.filter(d => d.stage === stage);
            const total = items.reduce((s, d) => s + d.value, 0);
            return (
              <div key={stage} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: "#374151" }}>{stage}</span>
                  <span style={{ color: "#64748b" }}>{items.length} · {total.toLocaleString()} ر.س</span>
                </div>
                <div style={{ height: 7, background: "#f1f5f9", borderRadius: 4 }}>
                  <div style={{ height: "100%", width: `${(items.length / Math.max(data.deals.length, 1)) * 100}%`, background: STAGE_COLOR[stage], borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 12, fontSize: 14 }}>✅ المهام العاجلة</div>
          {data.tasks.filter(t => t.status === "معلق").slice(0, 5).map(t => (
            <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{t.title}</div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{t.owner} · {t.due}</div>
              </div>
              <Dot p={t.priority} />
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 12, fontSize: 14 }}>💳 مبالغ غير مقبوضة</div>
          {unpaid.length === 0
            ? <div style={{ fontSize: 13, color: "#94a3b8", textAlign: "center", padding: "20px 0" }}>✅ لا توجد مبالغ معلقة</div>
            : unpaid.map(t => (
              <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{t.client}</div>
                  <div style={{ fontSize: 11, color: "#94a3b8" }}>{t.title}</div>
                </div>
                <span style={{ fontWeight: 800, color: "#dc2626" }}>{t.visitFee} ر.س</span>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}

// ── Tickets ───────────────────────────────────────────────
function TicketsView({ data, onUpdate, toast }) {
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null); // null | "add" | ticket-object

  const save = (tickets) => onUpdate("tickets", tickets);

  const addClient = (nc) => {
    const id = "CL-" + String(data.clients.length + 1).padStart(3, "0");
    onUpdate("clients", [...data.clients, { ...nc, id }]);
    toast("تم إضافة العميل ✓");
  };

  const handleSave = (f) => {
    if (modal === "add") {
      const id = "TK-" + String(data.tickets.length + 1).padStart(3, "0");
      save([...data.tickets, { ...f, id }]);
      toast("تم إضافة البلاغ ✓");
    } else {
      const updated = { ...modal, ...f };
      save(data.tickets.map(t => t.id === updated.id ? updated : t));
      if (selected?.id === updated.id) setSelected(updated);
      toast("تم تعديل البلاغ ✓");
    }
    setModal(null);
  };

  const toggleFee = (id) => {
    const updated = data.tickets.map(t => t.id === id ? { ...t, feePaid: !t.feePaid } : t);
    save(updated);
    if (selected?.id === id) setSelected(p => ({ ...p, feePaid: !p.feePaid }));
    toast("تم تحديث حالة القبض");
  };

  const del = (id) => {
    if (!window.confirm("حذف هذا البلاغ؟")) return;
    save(data.tickets.filter(t => t.id !== id));
    setSelected(null);
    toast("تم الحذف");
  };

  if (selected) {
    const t = selected;
    return (
      <div>
        {modal && <TicketModal initial={modal === "add" ? null : modal} onClose={() => setModal(null)} onSave={handleSave} onAddClient={addClient} technicians={data.technicians} clients={data.clients} />}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#3b82f6", cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>← رجوع</button>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setModal(t)} style={{ padding: "8px 14px", borderRadius: 9, border: "1.5px solid #e2e8f0", background: "#fff", fontFamily: "inherit", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>✏️ تعديل</button>
            <button onClick={() => del(t.id)} style={{ padding: "8px 14px", borderRadius: 9, border: "none", background: "#fee2e2", fontFamily: "inherit", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#dc2626" }}>🗑️ حذف</button>
          </div>
        </div>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: 1 }}>{t.id}</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: "#1e293b", marginTop: 2 }}>{t.title}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Dot p={t.priority} /><Badge label={t.status} /></div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 18 }}>
            {[["العميل", t.client], ["الفني", t.tech], ["الخدمة", t.service], ["التاريخ", t.date], ["الأولوية", t.priority], ["ملاحظات", t.notes || "—"]].map(([k, v]) => (
              <div key={k}><div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, marginBottom: 3 }}>{k}</div><div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{v}</div></div>
            ))}
          </div>

          {/* Phone + Map */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "#f0f9ff", borderRadius: 12, padding: "13px 15px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "#0ea5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>📞</div>
              <div>
                <div style={{ fontSize: 11, color: "#0369a1", fontWeight: 600, marginBottom: 2 }}>جوال العميل</div>
                <a href={`tel:${t.clientPhone}`} style={{ fontSize: 15, fontWeight: 800, color: "#0c4a6e", textDecoration: "none" }}>{t.clientPhone}</a>
              </div>
            </div>
            <a href={t.locationUrl} target="_blank" rel="noopener noreferrer" style={{ background: "#f0fdf4", borderRadius: 12, padding: "13px 15px", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>📍</div>
              <div>
                <div style={{ fontSize: 11, color: "#166534", fontWeight: 600, marginBottom: 2 }}>موقع العميل</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#14532d" }}>فتح في Google Maps ←</div>
              </div>
            </a>
          </div>

          {/* Warranty block */}
          <div style={{ borderRadius: 12, border: `2px solid ${t.warranty ? "#bbf7d0" : "#fecaca"}`, overflow: "hidden" }}>
            <div style={{ background: t.warranty ? "#f0fdf4" : "#fff7f7", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{t.warranty ? "🛡️" : "💳"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: t.warranty ? "#166534" : "#991b1b" }}>{t.warranty ? "العميل تحت الضمان" : "العميل خارج الضمان"}</div>
                <div style={{ fontSize: 11, color: t.warranty ? "#4ade80" : "#f87171" }}>{t.warranty ? "الزيارة مجانية — مشمولة بعقد الصيانة" : "تطبق رسوم الزيارة"}</div>
              </div>
              <span style={{ background: t.warranty ? "#22c55e" : "#ef4444", color: "#fff", borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>{t.warranty ? "ضمان ✓" : "بدون ضمان"}</span>
            </div>
            {!t.warranty && (
              <div style={{ background: "#fff", padding: "14px 16px", borderTop: "1px solid #fecaca", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, marginBottom: 3 }}>قيمة الزيارة</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#1e293b" }}>{(t.visitFee || 0).toLocaleString()} <span style={{ fontSize: 12, color: "#64748b" }}>ريال</span></div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, marginBottom: 6 }}>حالة القبض</div>
                  <button onClick={() => toggleFee(t.id)} style={{ background: t.feePaid ? "#22c55e" : "#f59e0b", color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
                    {t.feePaid ? "✓ تم القبض" : "⏳ لم يُقبض بعد"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      {modal && <TicketModal initial={null} onClose={() => setModal(null)} onSave={handleSave} onAddClient={addClient} technicians={data.technicians} clients={data.clients} />}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b" }}>📷 البلاغات <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 400 }}>({data.tickets.length})</span></div>
        <button onClick={() => setModal("add")} style={{ background: "#3b82f6", color: "#fff", border: "none", borderRadius: 10, padding: "9px 16px", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>➕ بلاغ جديد</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {data.tickets.map(t => (
          <div key={t.id} onClick={() => setSelected(t)} style={{ background: "#fff", borderRadius: 12, padding: "13px 16px", boxShadow: "0 1px 4px #0001", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", borderRight: `4px solid ${t.warranty ? "#22c55e" : "#f59e0b"}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📷</div>
              <div>
                <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 13 }}>{t.title}</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>{t.client} · {t.tech} · {t.date}</div>
                <div style={{ fontSize: 11, marginTop: 2 }}>
                  {t.warranty
                    ? <span style={{ color: "#16a34a", fontWeight: 600 }}>🛡️ ضمان</span>
                    : <span style={{ color: t.feePaid ? "#16a34a" : "#dc2626", fontWeight: 600 }}>💳 {t.visitFee} ر.س — {t.feePaid ? "✓ مقبوض" : "⏳ لم يُقبض"}</span>}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Dot p={t.priority} /><Badge label={t.status} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Deals ─────────────────────────────────────────────────
function DealsView({ data }) {
  return (
    <div>
      <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b", marginBottom: 16 }}>💼 الصفقات</div>
      <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 8 }}>
        {["عرض أسعار", "تفاوض", "إغلاق"].map(stage => {
          const items = data.deals.filter(d => d.stage === stage);
          return (
            <div key={stage} style={{ minWidth: 240, flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#fff", background: STAGE_COLOR[stage], borderRadius: 10, padding: "8px 14px", marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
                <span>{stage}</span>
                <span style={{ background: "rgba(255,255,255,.3)", borderRadius: 12, padding: "0 8px", fontSize: 12 }}>{items.length}</span>
              </div>
              {items.map(d => (
                <div key={d.id} style={{ background: "#fff", borderRadius: 10, padding: "13px", boxShadow: "0 1px 4px #0001", marginBottom: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", marginBottom: 5 }}>{d.client}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>{d.contact}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, color: "#1e293b", fontSize: 13 }}>{d.value.toLocaleString()} ر.س</span>
                    <span style={{ fontSize: 12, background: "#f0fdf4", color: "#166534", borderRadius: 12, padding: "2px 8px", fontWeight: 600 }}>{d.prob}</span>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Tasks ─────────────────────────────────────────────────
function TasksView({ data, onUpdate, toast }) {
  const [showAdd, setShowAdd] = useState(false);

  const toggle = (id) => {
    onUpdate("tasks", data.tasks.map(t => t.id === id ? { ...t, status: t.status === "منجز" ? "معلق" : "منجز" } : t));
    toast("تم تحديث المهمة");
  };
  const del = (id) => {
    if (!window.confirm("حذف هذه المهمة؟")) return;
    onUpdate("tasks", data.tasks.filter(t => t.id !== id));
    toast("تم الحذف");
  };
  const add = (f) => {
    const id = "TS-" + String(data.tasks.length + 1).padStart(3, "0");
    onUpdate("tasks", [...data.tasks, { ...f, id }]);
    setShowAdd(false);
    toast("تم إضافة المهمة ✓");
  };

  return (
    <div>
      {showAdd && <TaskModal onClose={() => setShowAdd(false)} onSave={add} />}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b" }}>✅ المهام <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 400 }}>({data.tasks.length})</span></div>
        <button onClick={() => setShowAdd(true)} style={{ background: "#3b82f6", color: "#fff", border: "none", borderRadius: 10, padding: "9px 16px", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>➕ مهمة جديدة</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {data.tasks.map(t => (
          <div key={t.id} style={{ background: "#fff", borderRadius: 12, padding: "13px 16px", boxShadow: "0 1px 4px #0001", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: t.status === "منجز" ? .6 : 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div onClick={() => toggle(t.id)} style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${t.status === "منجز" ? "#10b981" : "#d1d5db"}`, background: t.status === "منجز" ? "#10b981" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, flexShrink: 0 }}>
                {t.status === "منجز" ? "✓" : ""}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 13, textDecoration: t.status === "منجز" ? "line-through" : "none" }}>{t.title}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{t.owner} · {t.due}{t.ref ? ` · ${t.ref}` : ""}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Dot p={t.priority} />
              <Badge label={t.status} />
              <button onClick={() => del(t.id)} style={{ background: "#fee2e2", border: "none", borderRadius: 7, width: 27, height: 27, cursor: "pointer", color: "#dc2626", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Technicians ───────────────────────────────────────────
function TechniciansView({ data, onUpdate, toast }) {
  const toggle = (id) => {
    onUpdate("technicians", data.technicians.map(t => t.id === id ? { ...t, status: t.status === "متاح" ? "مشغول" : "متاح" } : t));
    toast("تم تحديث حالة الفني");
  };
  return (
    <div>
      <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b", marginBottom: 16 }}>🔌 الفنيون</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 14 }}>
        {data.technicians.map(tc => (
          <Card key={tc.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔌</div>
              <Badge label={tc.status} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{tc.name}</div>
            <div style={{ fontSize: 12, color: "#64748b", margin: "3px 0 8px" }}>{tc.specialty}</div>
            <a href={`tel:${tc.phone}`} style={{ fontSize: 12, color: "#3b82f6", fontWeight: 600, display: "block", marginBottom: 12, textDecoration: "none" }}>{tc.phone}</a>
            <button onClick={() => toggle(tc.id)} style={{ width: "100%", padding: "7px", borderRadius: 9, border: `1.5px solid ${tc.status === "متاح" ? "#fca5a5" : "#86efac"}`, background: tc.status === "متاح" ? "#fff7f7" : "#f0fdf4", fontFamily: "inherit", fontWeight: 600, fontSize: 12, cursor: "pointer", color: tc.status === "متاح" ? "#dc2626" : "#16a34a" }}>
              {tc.status === "متاح" ? "تعيين كـ مشغول" : "تعيين كـ متاح"}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Clients ───────────────────────────────────────────────
function ClientsView({ data, onUpdate, toast }) {
  const ICON = { "مجمع تجاري": "🏬", "مستودع": "🏪", "فندق": "🏨", "مصنع": "🏗️", "سكني": "🏘️", "مستشفى": "🏥", "مدرسة": "🏫", "بنك": "🏦", "شركة": "🏭", "أفراد": "👤", "حكومي": "🏛️", "أخرى": "🏢" };
  const [modal, setModal] = useState(null); // null | "add" | client-object

  const handleSave = (f) => {
    if (modal === "add") {
      const id = "CL-" + String(data.clients.length + 1).padStart(3, "0");
      onUpdate("clients", [...data.clients, { ...f, id }]);
      toast("تم إضافة العميل ✓");
    } else {
      onUpdate("clients", data.clients.map(c => c.id === modal.id ? { ...modal, ...f } : c));
      toast("تم تعديل العميل ✓");
    }
    setModal(null);
  };

  const del = (id) => {
    if (!window.confirm("هل تريد حذف هذا العميل؟")) return;
    onUpdate("clients", data.clients.filter(c => c.id !== id));
    toast("تم حذف العميل");
  };

  return (
    <div>
      {modal && <ClientModal initial={modal === "add" ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 21, fontWeight: 800, color: "#1e293b" }}>🏢 العملاء <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 400 }}>({data.clients.length})</span></div>
        <button onClick={() => setModal("add")} style={{ background: "#3b82f6", color: "#fff", border: "none", borderRadius: 10, padding: "9px 16px", fontFamily: "inherit", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>➕ عميل جديد</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {data.clients.map(c => (
          <div key={c.id} style={{ background: "#fff", borderRadius: 12, padding: "13px 16px", boxShadow: "0 1px 4px #0001", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{ICON[c.type] || "🏢"}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>{c.contact} · <a href={`tel:${c.phone}`} style={{ color: "#3b82f6", textDecoration: "none", fontWeight: 600 }}>{c.phone}</a></div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>{c.city}</div>
                <div style={{ fontSize: 11, background: "#f1f5f9", borderRadius: 7, padding: "2px 8px", marginTop: 4, color: "#374151", fontWeight: 600 }}>{c.type}</div>
              </div>
              <button onClick={() => setModal(c)} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 30, height: 30, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>✏️</button>
              <button onClick={() => del(c.id)} style={{ background: "#fee2e2", border: "none", borderRadius: 8, width: 30, height: 30, cursor: "pointer", color: "#dc2626", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [data, setData] = useState(null);
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("securacam-v2");
      setData(saved ? JSON.parse(saved) : INITIAL_DATA);
    } catch { setData(INITIAL_DATA); }
  }, []);

  useEffect(() => {
    if (!data) return;
    setSaving(true);
    const t = setTimeout(() => {
      try { localStorage.setItem("securacam-v2", JSON.stringify(data)); } catch {}
      setSaving(false);
    }, 700);
    return () => clearTimeout(t);
  }, [data]);

  const update = (section, arr) => setData(p => ({ ...p, [section]: arr }));
  const showToast = (msg) => setToast(msg);

  if (!data) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "sans-serif", color: "#64748b", gap: 12, fontSize: 15 }}>
      <span style={{ fontSize: 24 }}>📷</span> جارٍ تحميل SecuraCam...
    </div>
  );

  const views = {
    dashboard: <Dashboard data={data} />,
    tickets: <TicketsView data={data} onUpdate={update} toast={showToast} />,
    deals: <DealsView data={data} />,
    tasks: <TasksView data={data} onUpdate={update} toast={showToast} />,
    technicians: <TechniciansView data={data} onUpdate={update} toast={showToast} />,
    clients: <ClientsView data={data} onUpdate={update} toast={showToast} />,
  };

  return (
    <div dir="rtl" style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", display: "flex", height: "100vh", background: "#f8fafc", overflow: "hidden" }}>
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      {/* Sidebar */}
      <div style={{ width: 215, background: "#1e293b", display: "flex", flexDirection: "column", padding: "22px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 18px 22px", borderBottom: "1px solid #334155" }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>📷 SecuraCam</div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>أنظمة المراقبة والأمن</div>
          <div style={{ fontSize: 10, color: saving ? "#22c55e" : "#334155", marginTop: 5, transition: "color .3s" }}>
            {saving ? "● جارٍ الحفظ..." : "● محفوظ"}
          </div>
        </div>
        <nav style={{ padding: "14px 8px", flex: 1 }}>
          {NAV.map(n => (
            <button key={n.key} onClick={() => setActive(n.key)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 12px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit", background: active === n.key ? "#3b82f6" : "transparent", color: active === n.key ? "#fff" : "#94a3b8", fontWeight: active === n.key ? 700 : 500, fontSize: 13, marginBottom: 2, textAlign: "right" }}>
              <span style={{ fontSize: 15 }}>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "14px 18px", borderTop: "1px solid #334155" }}>
          <div style={{ fontSize: 11, color: "#475569" }}>الإصدار 2.0</div>
          <div style={{ fontSize: 10, color: "#334155", marginTop: 1 }}>البيانات تُحفظ تلقائياً</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto", padding: "26px 30px" }}>
        {views[active]}
      </div>
    </div>
  );
}
