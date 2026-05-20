import { RefreshCw, Info, ChevronDown, Calendar } from "lucide-react";
import MiniChart from "./MiniChart";

export default function StatsSection() {
  return (
    <section style={{ marginBottom: 40 }}>
      {/* Title row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>Статистика</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#888", fontSize: 12 }}>
            <span>Последнее обновление: 04.03.2026, 17:57</span>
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
          cursor: "pointer",
        }}>
          <span>2026-02-02</span>
          <span style={{ color: "#aaa", margin: "0 2px" }}>→</span>
          <span>2026-03-03 (UTC+8)</span>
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
          <div style={{
            fontSize: 38,
            fontWeight: 700,
            color: "#1a1a1a",
            marginTop: 10,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}>
            11,836.00
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", marginTop: 16 }}>
            <MiniChart />
          </div>
        </div>

        {/* Объем торговли */}
        <StatCard label="Объем торговли (USDT)" value="64,654,632.1" />

        {/* Депозит */}
        <StatCard label="Депозит (USDT)" value="1,418,083.54" />

        {/* Приглашенные */}
        <StatCard label="Приглашенные" value="2145" />

        {/* Трейдеры */}
        <StatCard label="Трейдеры" value="1456" />

        {/* Первые сделки */}
        <StatCard label="Первые сделки" value="985" />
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

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      backgroundColor: "#fff",
      borderRadius: 10,
      border: "1px solid #e8e8e8",
      padding: "16px 20px",
    }}>
      <LabelWithInfo label={label} />
      <div style={{
        fontSize: 28,
        fontWeight: 700,
        color: "#1a1a1a",
        marginTop: 10,
        letterSpacing: "-0.01em",
        lineHeight: 1.2,
      }}>
        {value}
      </div>
    </div>
  );
}
