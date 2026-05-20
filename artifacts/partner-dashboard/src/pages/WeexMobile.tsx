import { useState } from "react";
import { useAppData } from "../context/DataContext";
import EditableField from "../components/EditableField";

interface Props { onSwitch: () => void; }

type Period = "custom" | "7d" | "30d" | "month" | "prev";
const PERIODS: { id: Period; label: string }[] = [
  { id: "custom", label: "Пользовательский" },
  { id: "7d", label: "Последние 7 дней" },
  { id: "30d", label: "Последние 30 дней" },
  { id: "month", label: "Этот месяц" },
  { id: "prev", label: "Прошлый месяц" },
];

const Y = "#f5b731";
const DARK = "#111213";

export default function WeexMobile({ onSwitch }: Props) {
  const [period, setPeriod] = useState<Period>("custom");
  const [showPeriods, setShowPeriods] = useState(false);
  const { data, setWeex } = useAppData();
  const w = data.weex;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: DARK, color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", position: "relative", paddingBottom: 100 }}>

      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 18px 14px" }}>
        {/* Avatar + green dot */}
        <div style={{ position: "relative", cursor: "pointer" }} onClick={onSwitch}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", backgroundColor: "#2a2a2a", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AvatarIcon />
          </div>
          <div style={{ position: "absolute", bottom: 2, right: 2, width: 10, height: 10, borderRadius: "50%", backgroundColor: "#4ade80", border: `2px solid ${DARK}` }} />
        </div>
        {/* Right icons */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <BellIcon />
          <GlobeIcon />
          <HamburgerIcon />
        </div>
      </div>

      <div style={{ padding: "0 18px" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 18, marginTop: 4 }}>Обзор</h1>

        {/* Period dropdown */}
        <div style={{ position: "relative", marginBottom: 12, zIndex: 20 }}>
          <button onClick={() => setShowPeriods(!showPeriods)} style={{
            width: "100%", padding: "13px 16px", backgroundColor: "#1c1d1f",
            border: "1px solid #2c2d2f", borderRadius: 10, color: "#fff",
            fontSize: 15, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer",
          }}>
            <span>{PERIODS.find(p => p.id === period)?.label}</span>
            <ChevronDownIcon />
          </button>
          {showPeriods && (
            <div style={{ position: "absolute", top: "110%", left: 0, right: 0, backgroundColor: "#1c1d1f", border: "1px solid #2c2d2f", borderRadius: 10, overflow: "hidden" }}>
              {PERIODS.map(p => (
                <div key={p.id} onClick={() => { setPeriod(p.id); setShowPeriods(false); }}
                  style={{ padding: "13px 16px", fontSize: 15, cursor: "pointer", color: period === p.id ? Y : "#ccc", backgroundColor: period === p.id ? "#252527" : "transparent" }}>
                  {p.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Date range */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22, backgroundColor: "#1c1d1f", border: "1px solid #2c2d2f", borderRadius: 10, padding: "12px 16px" }}>
          <EditableField value={w.dateFrom} onChange={v => setWeex("dateFrom", v)} style={{ fontSize: 14, color: "#ccc" }} inputStyle={{ fontSize: 14, color: "#ccc", backgroundColor: "#1c1d1f" }} />
          <ArrowRightIcon color={Y} />
          <EditableField value={w.dateTo} onChange={v => setWeex("dateTo", v)} style={{ fontSize: 14, color: "#ccc" }} inputStyle={{ fontSize: 14, color: "#ccc", backgroundColor: "#1c1d1f" }} />
          <div style={{ marginLeft: "auto" }}><CalendarIcon /></div>
        </div>

        {/* Stat cards */}
        <WeexCard icon={<SwapIcon />} value={w.futuresVolume} onChange={v => setWeex("futuresVolume", v)} label="Объем торговли фьючерсами (группа) (USDT)" />
        <WeexCard icon={<DollarCircleIcon />} value={w.futuresCommission} onChange={v => setWeex("futuresCommission", v)} label="Комиссия за торговлю фьючерсами (группа) (USDT)" />
        <WeexCard icon={<PeopleIcon />} value={w.referrals} onChange={v => setWeex("referrals", v)} label="Рефералы" />
        <WeexCard icon={<DepositIcon />} value={w.depositors} onChange={v => setWeex("depositors", v)} label="Вкладчики" />
        <WeexCard icon={<TraderIcon />} value={w.traders} onChange={v => setWeex("traders", v)} label="Трейдеры" />
        <WeexCard icon={<SubPartnerIcon />} value={w.subPartners} onChange={v => setWeex("subPartners", v)} label="Суб-партнёры" />
      </div>

      {/* FAB */}
      <div style={{ position: "fixed", bottom: 34, right: 22, width: 52, height: 52, borderRadius: "50%", backgroundColor: Y, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 24px rgba(245,183,49,0.45)", cursor: "pointer", zIndex: 50 }}>
        <ArrowUpIcon />
      </div>
    </div>
  );
}

function WeexCard({ icon, value, onChange, label }: { icon: React.ReactNode; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div style={{ backgroundColor: "#1c1d1f", borderRadius: 14, padding: "16px 18px", marginBottom: 12, border: "1px solid #252527", display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: "#252527", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <EditableField value={value} onChange={onChange}
          style={{ fontSize: 22, fontWeight: 700, color: "#fff", display: "block", marginBottom: 3 }}
          inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1c1d1f", width: "100%" }} />
        <div style={{ fontSize: 12, color: "#5a5b5d", lineHeight: 1.4 }}>{label}</div>
      </div>
      <QuestionIcon />
    </div>
  );
}

/* ── SVG Icons ── */
function AvatarIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="10" r="5" fill="#888" />
      <path d="M3 23c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#888" strokeWidth="2" fill="none" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#aaa" strokeWidth="1.8" />
      <path d="M2 12h20M12 2c-3 4-3 16 0 20M12 2c3 4 3 16 0 20" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function HamburgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="#aaa" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 9l6 6 6-6" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ArrowRightIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M12 5l7 7-7 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="#888" strokeWidth="1.8" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="#888" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function QuestionIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#444" strokeWidth="1.6" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#444" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="17" r="0.8" fill="#444" />
    </svg>
  );
}
function ArrowUpIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 19V5M5 12l7-7 7 7" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Card icons — yellow on dark */
const I = (d: string, extra?: React.SVGProps<SVGPathElement>) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d={d} stroke={Y} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...extra} />
  </svg>
);

function SwapIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M7 16V4m0 0L3 8m4-4l4 4" stroke={Y} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 8v12m0 0l4-4m-4 4l-4-4" stroke={Y} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function DollarCircleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={Y} strokeWidth="1.8" />
      <path d="M12 7v10M9.5 9.5A2.5 2.5 0 0 1 12 8a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 0 2.5-1.5" stroke={Y} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function PeopleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3" stroke={Y} strokeWidth="1.8" />
      <path d="M3 21c0-4 2.7-7 6-7" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="7" r="3" stroke={Y} strokeWidth="1.8" />
      <path d="M21 21c0-4-2.7-7-6-7" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function DepositIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="11" width="18" height="10" rx="2" stroke={Y} strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 15v2M10 17h4" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function TraderIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke={Y} strokeWidth="1.8" />
      <path d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 4l2 2-2 2M19 6h-4" stroke={Y} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SubPartnerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c-1.66 0-3-4.03-3-9s1.34-9 3-9m0 18c1.66 0 3-4.03 3-9s-1.34-9-3-9m-9 9a9 9 0 0 1 9-9" stroke={Y} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
