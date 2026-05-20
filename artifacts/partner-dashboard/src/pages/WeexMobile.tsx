import { useState } from "react";
import { Bell, Globe, AlignJustify, Calendar, ChevronDown, HelpCircle, ArrowUp } from "lucide-react";
import EditableField from "../components/EditableField";
import { useAppData } from "../context/DataContext";

interface Props { onSwitch: () => void; }

type Period = "custom" | "7d" | "30d" | "month" | "prev";
const PERIODS: { id: Period; label: string }[] = [
  { id: "custom", label: "Пользовательский" },
  { id: "7d", label: "Последние 7 дней" },
  { id: "30d", label: "Последние 30 дней" },
  { id: "month", label: "Этот месяц" },
  { id: "prev", label: "Прошлый месяц" },
];

export default function WeexMobile({ onSwitch }: Props) {
  const [period, setPeriod] = useState<Period>("custom");
  const [showPeriods, setShowPeriods] = useState(false);
  const { data, setWeex } = useAppData();
  const w = data.weex;

  const currentLabel = PERIODS.find(p => p.id === period)?.label ?? "Пользовательский";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#111213", color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", position: "relative" }}>

      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 16px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "#2a2a2a", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} onClick={onSwitch}>
            <span style={{ fontSize: 18 }}>👤</span>
          </div>
          <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#4ade80", marginLeft: -10, marginTop: 20, border: "1.5px solid #111213" }} />
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          <Bell size={22} color="#aaa" />
          <Globe size={22} color="#aaa" />
          <AlignJustify size={22} color="#aaa" />
        </div>
      </div>

      <div style={{ padding: "0 16px 100px" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Обзор</h1>

        {/* Period selector */}
        <div style={{ position: "relative", marginBottom: 12 }}>
          <button onClick={() => setShowPeriods(!showPeriods)} style={{
            width: "100%", padding: "11px 14px", backgroundColor: "#1c1d1f", border: "1px solid #2a2a2a",
            borderRadius: 8, color: "#fff", fontSize: 14, display: "flex", alignItems: "center",
            justifyContent: "space-between", cursor: "pointer",
          }}>
            <span>{currentLabel}</span>
            <ChevronDown size={16} color="#888" />
          </button>
          {showPeriods && (
            <div style={{ position: "absolute", top: "110%", left: 0, right: 0, backgroundColor: "#1c1d1f", border: "1px solid #2a2a2a", borderRadius: 8, zIndex: 10, overflow: "hidden" }}>
              {PERIODS.map(p => (
                <div key={p.id} onClick={() => { setPeriod(p.id); setShowPeriods(false); }} style={{ padding: "11px 14px", fontSize: 14, cursor: "pointer", color: period === p.id ? "#f5b731" : "#ccc", backgroundColor: period === p.id ? "#252525" : "transparent" }}>
                  {p.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Date range */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, backgroundColor: "#1c1d1f", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px" }}>
          <EditableField value={w.dateFrom} onChange={(v) => setWeex("dateFrom", v)} style={{ fontSize: 13, color: "#ccc" }} inputStyle={{ fontSize: 13, color: "#ccc", backgroundColor: "#1c1d1f" }} />
          <span style={{ fontSize: 16, color: "#f5b731" }}>→</span>
          <EditableField value={w.dateTo} onChange={(v) => setWeex("dateTo", v)} style={{ fontSize: 13, color: "#ccc" }} inputStyle={{ fontSize: 13, color: "#ccc", backgroundColor: "#1c1d1f" }} />
          <Calendar size={16} color="#888" style={{ marginLeft: "auto" }} />
        </div>

        {/* Stat cards */}
        <WeexCard
          icon="📊"
          iconBg="#1a2a3a"
          value={w.futuresVolume}
          onChange={(v) => setWeex("futuresVolume", v)}
          label="Объем торговли фьючерсами (группа) (USDT)"
        />
        <WeexCard
          icon="💵"
          iconBg="#1a3a1a"
          value={w.futuresCommission}
          onChange={(v) => setWeex("futuresCommission", v)}
          label="Комиссия за торговлю фьючерсами (группа) (USDT)"
        />
        <WeexCard
          icon="👥"
          iconBg="#2a1a1a"
          value={w.referrals}
          onChange={(v) => setWeex("referrals", v)}
          label="Рефералы"
        />
        <WeexCard
          icon="📱"
          iconBg="#2a2a1a"
          value={w.depositors}
          onChange={(v) => setWeex("depositors", v)}
          label="Вкладчики"
        />
        <WeexCard
          icon="👤"
          iconBg="#1a1a3a"
          value={w.traders}
          onChange={(v) => setWeex("traders", v)}
          label="Трейдеры"
        />
        <WeexCard
          icon="🔗"
          iconBg="#2a1a2a"
          value={w.subPartners}
          onChange={(v) => setWeex("subPartners", v)}
          label="Суб-партнёры"
        />
      </div>

      {/* FAB */}
      <div style={{ position: "fixed", bottom: 32, right: 24, width: 50, height: 50, borderRadius: "50%", backgroundColor: "#f5b731", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(245,183,49,0.4)", cursor: "pointer", zIndex: 50 }}>
        <ArrowUp size={22} color="#111" strokeWidth={2.5} />
      </div>
    </div>
  );
}

function WeexCard({ icon, iconBg, value, onChange, label }: {
  icon: string; iconBg: string; value: string; onChange: (v: string) => void; label: string;
}) {
  return (
    <div style={{ backgroundColor: "#1c1d1f", borderRadius: 12, padding: "14px 16px", marginBottom: 10, border: "1px solid #252525", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <EditableField
          value={value}
          onChange={onChange}
          style={{ fontSize: 22, fontWeight: 700, color: "#fff", display: "block", marginBottom: 2 }}
          inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1c1d1f" }}
        />
        <div style={{ fontSize: 12, color: "#666", lineHeight: 1.4 }}>{label}</div>
      </div>
      <HelpCircle size={16} color="#444" flexShrink={0} />
    </div>
  );
}
