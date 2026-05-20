import { Info, ChevronDown, Calendar } from "lucide-react";
import { RefreshCw } from "lucide-react";
import MiniChart from "./MiniChart";
import EditableField from "./EditableField";
import { useAppData } from "../context/DataContext";

export default function StatsSection() {
  const { data, setPartner } = useAppData();
  const p = data.partner;

  return (
    <section style={{ marginBottom: 40 }}>
      {/* Title row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>Статистика</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#888", fontSize: 12 }}>
            <span>Последнее обновление:&nbsp;</span>
            <EditableField
              value={p.lastUpdate}
              onChange={(v) => setPartner("lastUpdate", v)}
              style={{ fontSize: 12, color: "#888" }}
              inputStyle={{ fontSize: 12, color: "#888" }}
            />
            <RefreshCw size={13} color="#888" style={{ cursor: "pointer" }} />
          </div>
        </div>
        <button style={{
          padding: "6px 16px",
          border: "1px solid #d0d0d0",
          borderRadius: 6,
          background: "#fff",
          fontSize: 13,
          fontWeight: 500,
          color: "#1a1a1a",
          cursor: "pointer",
        }}>
          Статистика
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, marginBottom: 20, flexWrap: "wrap" }}>
        <SelectFilter label="Все инструмен..." />
        <SelectFilter label="За последние ..." />

        {/* Date range */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          border: "1px solid #d0d0d0",
          borderRadius: 6,
          padding: "5px 12px",
          background: "#fff",
          fontSize: 13,
          color: "#333",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
        }}>
          <EditableField
            value={p.dateFrom}
            onChange={(v) => setPartner("dateFrom", v)}
            style={{ fontSize: 13, color: "#333" }}
            inputStyle={{ fontSize: 13, color: "#333" }}
          />
          <span style={{ color: "#aaa", margin: "0 2px" }}>→</span>
          <EditableField
            value={p.dateTo}
            onChange={(v) => setPartner("dateTo", v)}
            style={{ fontSize: 13, color: "#333" }}
            inputStyle={{ fontSize: 13, color: "#333" }}
          />
          <Calendar size={15} color="#888" style={{ marginLeft: 4 }} />
        </div>

        <button style={{
          padding: "5px 16px",
          borderRadius: 6,
          border: "1px solid #d0d0d0",
          background: "#fff",
          fontSize: 13,
          color: "#333",
          cursor: "pointer",
          fontWeight: 500,
        }}>
          Сбросить
        </button>
      </div>

      {/* Stats grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gridTemplateRows: "auto auto",
        gap: 12,
      }}>
        {/* Large card — Комиссионные */}
        <div style={{
          gridColumn: "1",
          gridRow: "1 / 3",
          backgroundColor: "#fff",
          borderRadius: 10,
          border: "1px solid #e8e8e8",
          padding: "20px 20px 16px",
          display: "flex",
          flexDirection: "column",
        }}>
          <LabelWithInfo label="Комиссионные (USDT)" />
          <div style={{ marginTop: 10 }}>
            <EditableField
              value={p.commissions}
              onChange={(v) => setPartner("commissions", v)}
              style={{
                fontSize: 38,
                fontWeight: 700,
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                display: "block",
              }}
              inputStyle={{
                fontSize: 38,
                fontWeight: 700,
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            />
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", marginTop: 16 }}>
            <MiniChart />
          </div>
        </div>

        <StatCard label="Объем торговли (USDT)" value={p.tradingVolume} onChange={(v) => setPartner("tradingVolume", v)} />
        <StatCard label="Депозит (USDT)" value={p.deposit} onChange={(v) => setPartner("deposit", v)} />
        <StatCard label="Приглашенные" value={p.invited} onChange={(v) => setPartner("invited", v)} />
        <StatCard label="Трейдеры" value={p.traders} onChange={(v) => setPartner("traders", v)} />
        <StatCard label="Первые сделки" value={p.firstDeals} onChange={(v) => setPartner("firstDeals", v)} />
      </div>
    </section>
  );
}

function SelectFilter({ label }: { label: string }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      border: "1px solid #d0d0d0",
      borderRadius: 6,
      padding: "5px 10px",
      background: "#fff",
      fontSize: 13,
      color: "#333",
      cursor: "pointer",
      minWidth: 140,
    }}>
      <span style={{ flex: 1 }}>{label}</span>
      <ChevronDown size={14} color="#888" />
    </div>
  );
}

function LabelWithInfo({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 13, color: "#666", fontWeight: 400 }}>{label}</span>
      <Info size={13} color="#aaa" />
    </div>
  );
}

function StatCard({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{
      backgroundColor: "#fff",
      borderRadius: 10,
      border: "1px solid #e8e8e8",
      padding: "16px 20px",
    }}>
      <LabelWithInfo label={label} />
      <div style={{ marginTop: 10 }}>
        <EditableField
          value={value}
          onChange={onChange}
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a1a",
            letterSpacing: "-0.01em",
            lineHeight: 1.2,
            display: "block",
          }}
          inputStyle={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a1a",
          }}
        />
      </div>
    </div>
  );
}
