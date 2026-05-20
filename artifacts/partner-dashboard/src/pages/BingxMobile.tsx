import { useState } from "react";
import { useAppData } from "../context/DataContext";
import EditableField from "../components/EditableField";

interface Props { onSwitch: () => void; }

type Tab = "trades" | "conversion" | "users";
type Period = "today" | "yesterday" | "7d" | "30d" | "month";

const PERIODS: { id: Period; label: string }[] = [
  { id: "today", label: "Сегодня" },
  { id: "yesterday", label: "Вчера" },
  { id: "7d", label: "Последние 7дн." },
  { id: "30d", label: "Последние 30дн." },
  { id: "month", label: "За этот месяц" },
];

const BG = "#0e0f11";
const CARD = "#141620";
const BLUE = "#3b82f6";

export default function BingxMobile({ onSwitch }: Props) {
  const [tab, setTab] = useState<Tab>("trades");
  const [period, setPeriod] = useState<Period>("7d");
  const { data, setBingx } = useAppData();
  const b = data.bingx;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: BG, color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Title row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 16px 12px" }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, cursor: "pointer" }} onClick={onSwitch}>
          Привет, партнер BingX
        </h1>
        <div style={{ display: "flex", gap: 8 }}>
          <IconBtn><RefreshIcon /></IconBtn>
          <IconBtn><CloseIcon /></IconBtn>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e1f22", padding: "0 16px" }}>
        {([
          ["trades", "Торги и комиссия"],
          ["conversion", "Конверсия"],
          ["users", "Пользователи"],
        ] as const).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding: "11px 0", marginRight: 22, border: "none", background: "none", cursor: "pointer",
            fontSize: 14, fontWeight: tab === id ? 600 : 400, whiteSpace: "nowrap",
            color: tab === id ? "#fff" : "#555",
            borderBottom: tab === id ? `2px solid ${BLUE}` : "2px solid transparent",
            marginBottom: -1,
          }}>{label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px 100px" }}>

        {/* Weekly report banner */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", backgroundColor: CARD, borderRadius: 10, marginBottom: 14, cursor: "pointer" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: BLUE, flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "#aaa", flex: 1 }}>
            Недельный партнерский отчет{" "}
            <EditableField value={b.weeklyReport} onChange={v => setBingx("weeklyReport", v)}
              style={{ fontSize: 13, color: "#aaa" }} inputStyle={{ fontSize: 13, color: "#aaa", backgroundColor: CARD }} />
          </span>
          <ChevronRightIcon />
        </div>

        {/* Data overview card */}
        <div style={{ backgroundColor: CARD, borderRadius: 14, padding: "16px", marginBottom: 16, border: "1px solid #1e2028" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>Обзор данных</span>
            <InfoIcon />
          </div>

          {/* Period buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
            {PERIODS.map(p => (
              <button key={p.id} onClick={() => setPeriod(p.id)} style={{
                padding: "8px 14px", border: "1px solid", borderRadius: 8, cursor: "pointer",
                fontSize: 13, fontWeight: 500,
                borderColor: period === p.id ? BLUE : "#2a2b30",
                backgroundColor: period === p.id ? "rgba(59,130,246,0.12)" : "transparent",
                color: period === p.id ? BLUE : "#666",
              }}>{p.label}</button>
            ))}
          </div>

          {/* 3 metric boxes */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 18 }}>
            <MetricBox
              label="Комиссия (USDT)"
              value={b.commission}
              onChange={v => setBingx("commission", v)}
              change={b.commissionChange}
              onChangeChange={v => setBingx("commissionChange", v)}
              positive={true}
            />
            <MetricBox
              label="Объем торгов"
              value={b.tradeVolume}
              onChange={v => setBingx("tradeVolume", v)}
              change={b.tradeVolumeChange}
              onChangeChange={v => setBingx("tradeVolumeChange", v)}
              positive={true}
            />
            <MetricBox
              label={"Кол-во трейде-\nров"}
              value={b.traders}
              onChange={v => setBingx("traders", v)}
              change={b.tradersChange}
              onChangeChange={v => setBingx("tradersChange", v)}
              positive={false}
            />
          </div>

          {/* Chart */}
          <BingxChart />
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, backgroundColor: BG, borderTop: "1px solid #1a1b1e", display: "flex", paddingBottom: 8 }}>
        <NavItem icon={<HomeIcon active={false} />} label="Главная" active={false} />
        <NavItem icon={<DataIcon active={true} />} label="Данные" active={true} />
        <NavItem icon={<ActivityIcon />} label="Активность" active={false} dot />
        <NavItem icon={<ToolsIcon />} label="Инструментарий" active={false} />
      </div>
    </div>
  );
}

function IconBtn({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: "#1a1b1e", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      {children}
    </div>
  );
}

function MetricBox({ label, value, onChange, change, onChangeChange, positive }: {
  label: string; value: string; onChange: (v: string) => void;
  change: string; onChangeChange: (v: string) => void; positive: boolean;
}) {
  return (
    <div style={{ backgroundColor: BG, borderRadius: 10, padding: "10px 10px 10px", border: "1px solid #1e2028" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: "#777", lineHeight: 1.4, flex: 1, whiteSpace: "pre-line" }}>{label}</span>
        <SmallChevronRight />
      </div>
      <EditableField value={value} onChange={onChange}
        style={{ fontSize: 14, fontWeight: 700, color: "#fff", display: "block", marginBottom: 7, wordBreak: "break-all", lineHeight: 1.3 }}
        inputStyle={{ fontSize: 14, fontWeight: 700, color: "#fff", backgroundColor: BG, width: "100%" }} />
      <div style={{
        display: "inline-flex", alignItems: "center",
        backgroundColor: positive ? "rgba(74,222,128,0.15)" : "rgba(239,68,68,0.15)",
        borderRadius: 5, padding: "3px 7px",
      }}>
        <EditableField value={change} onChange={onChangeChange}
          style={{ fontSize: 11, fontWeight: 600, color: positive ? "#4ade80" : "#ef4444" }}
          inputStyle={{ fontSize: 11, fontWeight: 600, color: positive ? "#4ade80" : "#ef4444", backgroundColor: "transparent" }} />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, dot }: { icon: React.ReactNode; label: string; active: boolean; dot?: boolean }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0 6px", cursor: "pointer", position: "relative" }}>
      <div style={{ position: "relative" }}>
        {icon}
        {dot && <div style={{ position: "absolute", top: -2, right: -4, width: 7, height: 7, borderRadius: "50%", backgroundColor: "#ef4444", border: `1.5px solid ${BG}` }} />}
      </div>
      <span style={{ fontSize: 10, marginTop: 4, color: active ? BLUE : "#555" }}>{label}</span>
    </div>
  );
}

function BingxChart() {
  const pts = [62, 45, 18, 12, 55, 52, 30, 28, 25, 12, 8, 25, 27, 22, 18, 10, 14, 10, 8, 12, 8, 6, 10, 8, 5, 8, 6, 4, 7, 5];
  const W = 320, H = 160, pL = 38, pB = 24, pR = 8, pT = 10;
  const maxY = 70;
  const xs = pts.map((_, i) => pL + (i / (pts.length - 1)) * (W - pL - pR));
  const ys = pts.map(v => pT + (1 - v / maxY) * (H - pT - pB));
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const fillD = d + ` L${xs[xs.length-1].toFixed(1)},${H-pB} L${xs[0].toFixed(1)},${H-pB} Z`;
  const yLabels = [70, 60, 50, 40, 30, 20, 10, 0];
  const xLabels = ["09-12", "09-24", "10-06", "10-18", "10-30", "11-11", "11-23", "12-"];
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id="bxgrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={BLUE} stopOpacity="0.35" />
          <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
        </linearGradient>
      </defs>
      {yLabels.map((v, i) => {
        const y = pT + (i / (yLabels.length - 1)) * (H - pT - pB);
        return (
          <g key={v}>
            <line x1={pL} y1={y} x2={W - pR} y2={y} stroke="#1e2028" strokeWidth="1" strokeDasharray="4,4" />
            <text x={pL - 5} y={y + 4} textAnchor="end" fontSize="9" fill="#4a4b50">{v}</text>
          </g>
        );
      })}
      {xLabels.map((label, i) => {
        const x = pL + (i / (xLabels.length - 1)) * (W - pL - pR);
        return <text key={label} x={x} y={H} textAnchor="middle" fontSize="9" fill="#4a4b50">{label}</text>;
      })}
      <path d={fillD} fill="url(#bxgrad)" />
      <path d={d} fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── SVG Icons ── */
function RefreshIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function CloseIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="#aaa" strokeWidth="2" strokeLinecap="round" /></svg>;
}
function ChevronRightIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function SmallChevronRight() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function InfoIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#3a3b40" strokeWidth="1.8" />
      <path d="M12 8v4M12 16h.01" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function HomeIcon({ active }: { active: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 12L12 3l9 9M5 10v9a1 1 0 0 0 1 1h4v-4h4v4h4a1 1 0 0 0 1-1v-9" stroke={active ? BLUE : "#555"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function DataIcon({ active }: { active: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="12" width="4" height="9" rx="1" fill={active ? BLUE : "#555"} /><rect x="10" y="7" width="4" height="14" rx="1" fill={active ? BLUE : "#555"} /><rect x="17" y="3" width="4" height="18" rx="1" fill={active ? BLUE : "#555"} /></svg>;
}
function ActivityIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function ToolsIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
