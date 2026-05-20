import { useState } from "react";
import { AlignJustify, Globe, Moon, MoreHorizontal, Calendar, ChevronDown, TrendingUp, BarChart2, Clock } from "lucide-react";
import EditableField from "../components/EditableField";
import { useAppData } from "../context/DataContext";

interface Props { onSwitch: () => void; }

export default function BitunixMobile({ onSwitch }: Props) {
  const [activeTab, setActiveTab] = useState<"perf" | "ref">("perf");
  const { data, setBitunix } = useAppData();
  const b = data.bitunix;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#111", color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", backgroundColor: "#111" }}>
        <AlignJustify size={20} color="#fff" style={{ cursor: "pointer" }} onClick={onSwitch} />
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <BitunixLogo />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Globe size={19} color="#aaa" />
          <Moon size={19} color="#aaa" />
          <MoreHorizontal size={19} color="#aaa" />
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: "6px 16px 10px", fontSize: 13, color: "#888" }}>
        Обзор данных <span style={{ color: "#555" }}>/</span> <span style={{ color: "#ccc" }}>Общий обзор</span>
      </div>

      {/* Blue info banner */}
      <div style={{ margin: "0 16px 16px", padding: "10px 14px", backgroundColor: "#0d2d4a", borderRadius: 8, borderLeft: "3px solid #3b82f6", fontSize: 12, color: "#6bb3f5", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        е торговые данные рассчитываются на основе обменного курса
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px" }}>

        {/* Metrics card */}
        <div style={{ backgroundColor: "#1a1a1a", borderRadius: 12, padding: "16px", marginBottom: 16, border: "1px solid #2a2a2a" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Обзор метрик</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: "#252525", borderRadius: 6, padding: "5px 10px" }}>
              <span style={{ fontSize: 11, color: "#aaa" }}>
                <EditableField value={b.dateFrom} onChange={(v) => setBitunix("dateFrom", v)} style={{ fontSize: 11, color: "#aaa" }} inputStyle={{ fontSize: 11, color: "#aaa", backgroundColor: "#252525" }} />
              </span>
              <span style={{ fontSize: 11, color: "#555" }}> ~ </span>
              <span style={{ fontSize: 11, color: "#aaa" }}>
                <EditableField value={b.dateTo} onChange={(v) => setBitunix("dateTo", v)} style={{ fontSize: 11, color: "#aaa" }} inputStyle={{ fontSize: 11, color: "#aaa", backgroundColor: "#252525" }} />
              </span>
              <Calendar size={13} color="#555" />
            </div>
          </div>

          <Row label="Зарегистрированные пользователи (человек)">
            <EditableField value={b.registered} onChange={(v) => setBitunix("registered", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
          </Row>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginTop: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>Моя комиссия (USDT)</div>
              <EditableField value={b.myCommission} onChange={(v) => setBitunix("myCommission", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>Комиссия (USDT)</div>
              <EditableField value={b.commission} onChange={(v) => setBitunix("commission", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginTop: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>Первый депозит</div>
              <EditableField value={b.firstDeposit} onChange={(v) => setBitunix("firstDeposit", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>Начинающий трейдер</div>
              <EditableField value={b.beginnerTrader} onChange={(v) => setBitunix("beginnerTrader", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
            </div>
          </div>
        </div>

        {/* Date range row */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, backgroundColor: "#1a1a1a", borderRadius: 8, padding: "9px 12px", border: "1px solid #2a2a2a" }}>
            <EditableField value={b.dateFrom} onChange={(v) => setBitunix("dateFrom", v)} style={{ fontSize: 12, color: "#ccc" }} inputStyle={{ fontSize: 12, color: "#ccc", backgroundColor: "#1a1a1a" }} />
            <span style={{ color: "#555" }}> ~ </span>
            <EditableField value={b.dateTo} onChange={(v) => setBitunix("dateTo", v)} style={{ fontSize: 12, color: "#ccc" }} inputStyle={{ fontSize: 12, color: "#ccc", backgroundColor: "#1a1a1a" }} />
          </div>
          <div style={{ backgroundColor: "#1a1a1a", borderRadius: 8, padding: "9px 12px", border: "1px solid #2a2a2a" }}>
            <Calendar size={16} color="#888" />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #2a2a2a", marginBottom: 16 }}>
          {([["perf", "Показатели производительности"], ["ref", "Реферальная ссылка"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              flex: 1, padding: "10px 4px", border: "none", background: "none", cursor: "pointer",
              fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              color: activeTab === id ? "#4ade80" : "#555",
              borderBottom: activeTab === id ? "2px solid #4ade80" : "2px solid transparent",
              marginBottom: -1,
            }}>{label}</button>
          ))}
        </div>

        {/* Volume dropdown */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14, cursor: "pointer" }}>
          <span style={{ fontSize: 13, color: "#ccc" }}>Общий объем</span>
          <ChevronDown size={14} color="#666" />
        </div>

        {/* Chart card */}
        <div style={{ backgroundColor: "#1a1a1a", borderRadius: 12, padding: "16px", marginBottom: 32, border: "1px solid #2a2a2a" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Мой общий доход (USDT)</div>
              <EditableField value={b.totalIncome} onChange={(v) => setBitunix("totalIncome", v)} style={{ fontSize: 22, fontWeight: 700, color: "#fff" }} inputStyle={{ fontSize: 22, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }} />
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <ChartBtn active={false}><Clock size={14} /></ChartBtn>
              <ChartBtn active={true}><TrendingUp size={14} /></ChartBtn>
              <ChartBtn active={false}><BarChart2 size={14} /></ChartBtn>
            </div>
          </div>
          <BitunixChart />
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>{label}</div>
      {children}
    </div>
  );
}

function ChartBtn({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <div style={{ width: 30, height: 30, borderRadius: 6, backgroundColor: active ? "#4ade80" : "#252525", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: active ? "#111" : "#888" }}>
      {children}
    </div>
  );
}

function BitunixChart() {
  const pts = [60, 80, 50, 30, 10, 5, 8, 120, 90, 40, 20, 10, 5, 3];
  const w = 320, h = 140, pad = 10;
  const max = Math.max(...pts);
  const xs = pts.map((_, i) => pad + (i / (pts.length - 1)) * (w - pad * 2));
  const ys = pts.map((v) => h - pad - (v / max) * (h - pad * 2 - 20));
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const fill = d + ` L${(w - pad).toFixed(1)},${h} L${pad},${h} Z`;
  const yLabels = [400000, 300000, 200000];
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", right: 0, top: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", height: 120, fontSize: 9, color: "#555", textAlign: "right" }}>
        {yLabels.map(l => <span key={l}>{l.toLocaleString()}</span>)}
      </div>
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
          </linearGradient>
        </defs>
        {yLabels.map((_, i) => {
          const y = pad + 10 + i * ((h - pad * 2 - 20) / (yLabels.length - 1));
          return <line key={i} x1={pad} y1={y} x2={w - pad} y2={y} stroke="#2a2a2a" strokeWidth="1" />;
        })}
        <path d={fill} fill="url(#bg)" />
        <path d={d} fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={xs[7].toFixed(1)} cy={ys[7].toFixed(1)} r="4" fill="#4ade80" />
      </svg>
    </div>
  );
}

function BitunixLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#111" }} />
      </div>
      <span style={{ fontSize: 18, fontWeight: 800, color: "#4ade80", fontStyle: "italic" }}>Bitunix</span>
    </div>
  );
}
