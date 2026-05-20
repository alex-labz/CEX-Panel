import { useState } from "react";
import { RefreshCw, X, ChevronRight, Home, BarChart2, Activity, Wrench } from "lucide-react";
import EditableField from "../components/EditableField";
import { useAppData } from "../context/DataContext";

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

export default function BingxMobile({ onSwitch }: Props) {
  const [tab, setTab] = useState<Tab>("trades");
  const [period, setPeriod] = useState<Period>("7d");
  const { data, setBingx } = useAppData();
  const b = data.bingx;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0e0f11", color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", display: "flex", flexDirection: "column" }}>

      {/* Title row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 16px 10px" }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, margin: 0, cursor: "pointer" }} onClick={onSwitch}>
          Привет, партнер BingX
        </h1>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, backgroundColor: "#1a1b1e", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <RefreshCw size={16} color="#aaa" />
          </div>
          <div style={{ width: 34, height: 34, borderRadius: 8, backgroundColor: "#1a1b1e", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={16} color="#aaa" />
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", borderBottom: "1px solid #1e1f22", padding: "0 16px" }}>
        {([["trades", "Торги и комиссия"], ["conversion", "Конверсия"], ["users", "Пользователи"]] as const).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding: "10px 0", marginRight: 20, border: "none", background: "none", cursor: "pointer",
            fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
            color: tab === id ? "#fff" : "#555",
            borderBottom: tab === id ? "2px solid #3b82f6" : "2px solid transparent",
            marginBottom: -1,
          }}>{label}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "14px 16px 90px" }}>

        {/* Weekly report banner */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", backgroundColor: "#141620", borderRadius: 8, marginBottom: 14, cursor: "pointer" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#3b82f6", flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "#aaa", flex: 1 }}>
            Недельный партнерский отчет{" "}
            <EditableField value={b.weeklyReport} onChange={(v) => setBingx("weeklyReport", v)} style={{ fontSize: 13, color: "#aaa" }} inputStyle={{ fontSize: 13, color: "#aaa", backgroundColor: "#141620" }} />
          </span>
          <ChevronRight size={15} color="#555" />
        </div>

        {/* Data overview card */}
        <div style={{ backgroundColor: "#141620", borderRadius: 12, padding: "16px", marginBottom: 16, border: "1px solid #1e2028" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
            <span style={{ fontSize: 15, fontWeight: 700 }}>Обзор данных</span>
            <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#2a2b30", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 9, color: "#888" }}>ℹ</span>
            </div>
          </div>

          {/* Period buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {PERIODS.map(p => (
              <button key={p.id} onClick={() => setPeriod(p.id)} style={{
                padding: "7px 12px", border: "1px solid", borderRadius: 6, cursor: "pointer",
                fontSize: 12, fontWeight: 500,
                borderColor: period === p.id ? "#3b82f6" : "#2a2b30",
                backgroundColor: period === p.id ? "rgba(59,130,246,0.1)" : "transparent",
                color: period === p.id ? "#3b82f6" : "#666",
              }}>{p.label}</button>
            ))}
          </div>

          {/* 3 metric boxes */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
            <MetricBox
              label="Комиссия (USDT)"
              value={b.commission}
              onChange={(v) => setBingx("commission", v)}
              change={b.commissionChange}
              onChangeChange={(v) => setBingx("commissionChange", v)}
              positive={true}
            />
            <MetricBox
              label="Объем торгов"
              value={b.tradeVolume}
              onChange={(v) => setBingx("tradeVolume", v)}
              change={b.tradeVolumeChange}
              onChangeChange={(v) => setBingx("tradeVolumeChange", v)}
              positive={true}
            />
            <MetricBox
              label="Кол-во трейде-ров"
              value={b.traders}
              onChange={(v) => setBingx("traders", v)}
              change={b.tradersChange}
              onChangeChange={(v) => setBingx("tradersChange", v)}
              positive={false}
            />
          </div>

          {/* Chart */}
          <BingxChart />
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, backgroundColor: "#0e0f11", borderTop: "1px solid #1e1f22", display: "flex" }}>
        {([
          ["home", Home, "Главная", false],
          ["data", BarChart2, "Данные", true],
          ["activity", Activity, "Активность", false],
          ["tools", Wrench, "Инструментарий", false],
        ] as const).map(([id, Icon, label, active]) => (
          <div key={id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0 14px", cursor: "pointer" }}>
            <Icon size={20} color={active ? "#3b82f6" : "#555"} />
            <span style={{ fontSize: 10, marginTop: 4, color: active ? "#3b82f6" : "#555" }}>{label}</span>
            {id === "activity" && <div style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", backgroundColor: "#ef4444", marginLeft: 14, marginTop: -2 }} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function MetricBox({ label, value, onChange, change, onChangeChange, positive }: {
  label: string; value: string; onChange: (v: string) => void;
  change: string; onChangeChange: (v: string) => void; positive: boolean;
}) {
  return (
    <div style={{ backgroundColor: "#0e0f11", borderRadius: 8, padding: "10px 8px", border: "1px solid #1e2028" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 2, marginBottom: 6 }}>
        <span style={{ fontSize: 10, color: "#777", lineHeight: 1.3 }}>{label}</span>
        <ChevronRight size={10} color="#555" style={{ flexShrink: 0 }} />
      </div>
      <EditableField
        value={value}
        onChange={onChange}
        style={{ fontSize: 13, fontWeight: 700, color: "#fff", display: "block", marginBottom: 5, wordBreak: "break-all" }}
        inputStyle={{ fontSize: 13, fontWeight: 700, color: "#fff", backgroundColor: "#0e0f11", width: "100%" }}
      />
      <div style={{ display: "inline-flex", alignItems: "center", backgroundColor: positive ? "rgba(74,222,128,0.15)" : "rgba(239,68,68,0.15)", borderRadius: 4, padding: "2px 5px" }}>
        <EditableField
          value={change}
          onChange={onChangeChange}
          style={{ fontSize: 10, fontWeight: 600, color: positive ? "#4ade80" : "#ef4444" }}
          inputStyle={{ fontSize: 10, fontWeight: 600, color: positive ? "#4ade80" : "#ef4444", backgroundColor: "transparent" }}
        />
      </div>
    </div>
  );
}

function BingxChart() {
  const pts = [62, 45, 18, 12, 25, 55, 52, 30, 28, 25, 12, 8, 25, 27, 22, 18, 10, 14, 10, 8, 12, 8, 6, 10, 8, 5, 8, 6, 4, 7];
  const w = 320, h = 150, padL = 50, padB = 28, padR = 10, padT = 10;
  const max = 70;
  const xs = pts.map((_, i) => padL + (i / (pts.length - 1)) * (w - padL - padR));
  const ys = pts.map((v) => padT + (1 - v / max) * (h - padT - padB));
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const fill = d + ` L${xs[xs.length - 1].toFixed(1)},${h - padB} L${xs[0].toFixed(1)},${h - padB} Z`;
  const yLabels = [70, 60, 50, 40, 30, 20, 10, 0];
  const xLabels = ["09-12", "09-24", "10-06", "10-18", "10-30", "11-11", "11-23", "12-"];
  return (
    <div>
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
        <defs>
          <linearGradient id="bxg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {yLabels.map((v, i) => {
          const y = padT + (i / (yLabels.length - 1)) * (h - padT - padB);
          return (
            <g key={v}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#1e2028" strokeWidth="1" strokeDasharray="3,3" />
              <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="9" fill="#555">{v}</text>
            </g>
          );
        })}
        {xLabels.map((label, i) => {
          const x = padL + (i / (xLabels.length - 1)) * (w - padL - padR);
          return <text key={label} x={x} y={h} textAnchor="middle" fontSize="9" fill="#555">{label}</text>;
        })}
        <path d={fill} fill="url(#bxg)" />
        <path d={d} fill="none" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
