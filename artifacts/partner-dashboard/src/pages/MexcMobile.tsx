import { useState } from "react";
import { ChevronLeft, Headphones, AlignJustify, ChevronDown, Eye, ChevronRight, ChevronUp, Users, ArrowUpDown, DollarSign } from "lucide-react";
import EditableField from "../components/EditableField";
import { useAppData } from "../context/DataContext";

type Tab = "overview" | "commissions";
type Period = "7d" | "30d" | "month" | "prev" | "custom";

const PERIOD_LABELS: Record<Period, string> = {
  "7d": "Последние 7 дней",
  "30d": "Последние 30 дней",
  "month": "Этот месяц",
  "prev": "Прошлый месяц",
  "custom": "Выбрать",
};

interface Props {
  onSwitch: () => void;
}

export default function MexcMobile({ onSwitch }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [period, setPeriod] = useState<Period>("30d");
  const { data, setMexc } = useAppData();
  const m = data.mexc;

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0a0a0a",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Top nav */}
      <div style={{ padding: "14px 16px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <ChevronLeft size={22} color="#fff" style={{ cursor: "pointer" }} onClick={onSwitch} />
        <span style={{ fontSize: 16, fontWeight: 600, flex: 1, textAlign: "center" }}>Реферальная программа</span>
        <Headphones size={20} color="#fff" style={{ cursor: "pointer" }} />
      </div>

      {/* Header with logo */}
      <div style={{
        padding: "8px 16px 12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #1e1e1e",
      }}>
        <MexcLogo />
        <AlignJustify size={20} color="#fff" style={{ cursor: "pointer" }} />
      </div>

      {/* Управление row */}
      <div style={{ padding: "0 16px", borderBottom: "1px solid #1e1e1e" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
              {[0,1,2,3].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: 2, backgroundColor: "#555" }} />)}
            </div>
            <span style={{ fontSize: 15, color: "#fff" }}>Управление</span>
          </div>
          <ChevronDown size={18} color="#666" />
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {activeTab === "overview"
          ? <OverviewTab m={m} setMexc={setMexc} />
          : <CommissionsTab m={m} setMexc={setMexc} period={period} setPeriod={setPeriod} />
        }
      </div>

      {/* Bottom tabs */}
      <div style={{
        display: "flex",
        alignItems: "center",
        borderTop: "1px solid #1e1e1e",
        backgroundColor: "#0a0a0a",
        position: "sticky",
        bottom: 0,
      }}>
        <TabBtn label="Комиссионные" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
        <TabBtn label="Реферальные комиссионн..." active={activeTab === "commissions"} onClick={() => setActiveTab("commissions")} />
        <div style={{ padding: "0 12px" }}>
          <ChevronRight size={16} color="#555" />
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ m, setMexc }: { m: ReturnType<typeof useAppData>["data"]["mexc"]; setMexc: (k: any, v: string) => void }) {
  return (
    <div style={{ padding: "20px 16px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Обзор</h1>

      {/* Commission level */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ fontSize: 14, color: "#aaa" }}>Уровень комиссионных</span>
        <EditableField
          value={m.commissionLevel}
          onChange={(v) => setMexc("commissionLevel", v)}
          style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}
          inputStyle={{ fontSize: 14, fontWeight: 700, color: "#fff", backgroundColor: "#1a1a1a" }}
        />
        <span style={{ fontSize: 11, fontWeight: 600, color: "#3b82f6", backgroundColor: "#1e3a5f", padding: "2px 8px", borderRadius: 4 }}>
          Макс.
        </span>
        <ChevronRight size={16} color="#555" />
      </div>

      {/* Pending + Withdraw */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: "#777" }}>Ожидающий вывода</span>
            <Eye size={14} color="#555" />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <EditableField
              value={m.pendingWithdrawal}
              onChange={(v) => setMexc("pendingWithdrawal", v)}
              style={{ fontSize: 30, fontWeight: 700, color: "#fff" }}
              inputStyle={{ fontSize: 30, fontWeight: 700, color: "#fff", backgroundColor: "#0a0a0a" }}
            />
            <span style={{ fontSize: 15, color: "#aaa" }}>USDT</span>
            <ChevronDown size={16} color="#666" />
          </div>
        </div>
        <button style={{
          padding: "11px 22px",
          backgroundColor: "#3b82f6",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
        }}>Вывод</button>
      </div>

      {/* Cards */}
      <DarkCard
        icon={<DollarSign size={15} color="#666" />}
        label="Общие комиссионные (USDT)"
        value={m.totalCommissions}
        onChange={(v) => setMexc("totalCommissions", v)}
        daily={m.dailyChangeCommissions}
        onDailyChange={(v) => setMexc("dailyChangeCommissions", v)}
      />
      <DarkCard
        icon={<Users size={15} color="#666" />}
        label="Рефералы"
        value={m.referrals}
        onChange={(v) => setMexc("referrals", v)}
        daily={m.dailyChangeReferrals}
        onDailyChange={(v) => setMexc("dailyChangeReferrals", v)}
      />
      <DarkCard
        icon={<ArrowUpDown size={15} color="#666" />}
        label="Торгующие пользователи"
        value={m.tradingUsers}
        onChange={(v) => setMexc("tradingUsers", v)}
        daily={m.dailyChangeTradingUsers}
        onDailyChange={(v) => setMexc("dailyChangeTradingUsers", v)}
      />
    </div>
  );
}

function CommissionsTab({ m, setMexc, period, setPeriod }: {
  m: ReturnType<typeof useAppData>["data"]["mexc"];
  setMexc: (k: any, v: string) => void;
  period: Period;
  setPeriod: (p: Period) => void;
}) {
  return (
    <div style={{ padding: "20px 16px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 24 }}>
        <EditableField
          value={m.commissionsValue}
          onChange={(v) => setMexc("commissionsValue", v)}
          style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}
          inputStyle={{ fontSize: 28, fontWeight: 700, color: "#fff", backgroundColor: "#0a0a0a" }}
        />
        <span style={{ fontSize: 14, color: "#666" }}>USDT</span>
      </div>

      {/* Chart area */}
      <div style={{ position: "relative", height: 160, marginBottom: 32 }}>
        <div style={{ position: "absolute", top: 0, right: 0, fontSize: 11, color: "#555" }}>0</div>
        <div style={{ position: "absolute", bottom: 24, left: 0, right: 0, height: 1, backgroundColor: "#3b82f6" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", justifyContent: "space-between", fontSize: 11, color: "#555" }}>
          <span>04-20</span><span>04-30</span><span>05-10</span><span>05-20</span>
        </div>
      </div>

      {/* Period selector */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
          <button key={p} onClick={() => setPeriod(p)} style={{
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 13,
            fontWeight: period === p ? 600 : 400,
            backgroundColor: period === p ? "#2a2a2a" : "transparent",
            color: period === p ? "#fff" : "#555",
          }}>
            {PERIOD_LABELS[p]}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", padding: "20px 0 8px" }}>
        <ChevronUp size={20} color="#555" />
      </div>

      {/* Telegram section */}
      <div style={{ paddingTop: 20, borderTop: "1px solid #1e1e1e" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Функции Telegram-бота</h2>
        <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
          <span style={{ fontSize: 13, color: "#3b82f6", cursor: "pointer" }}>Инструкции</span>
          <span style={{ fontSize: 13, color: "#555", cursor: "pointer" }}>Подробности &gt;</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "16px" }}>
          <div style={{
            width: 60, height: 60, borderRadius: 14,
            backgroundColor: "#1a1a1a",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 14,
            fontSize: 26,
          }}>💬</div>
          <p style={{ fontSize: 14, fontWeight: 600, color: "#fff", textAlign: "center", marginBottom: 8 }}>
            Группы Telegram еще не привязаны
          </p>
          <p style={{ fontSize: 12, color: "#555", textAlign: "center", lineHeight: 1.7 }}>
            Создавайте и управляйте своим сообществом с помощью TG бота.
            Автоматизируйте распространение контента и отслеживайте данные, чтобы повысить эффективность.
          </p>
        </div>
      </div>
    </div>
  );
}

function DarkCard({ icon, label, value, onChange, daily, onDailyChange }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  daily: string;
  onDailyChange: (v: string) => void;
}) {
  return (
    <div style={{
      backgroundColor: "#141414",
      borderRadius: 12,
      padding: "16px",
      marginBottom: 10,
      border: "1px solid #222",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        {icon}
        <span style={{ fontSize: 13, color: "#666" }}>{label}</span>
      </div>
      <div style={{ borderBottom: "1px dashed #252525", marginBottom: 12, marginTop: 8 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <EditableField
          value={value}
          onChange={onChange}
          style={{ fontSize: 20, fontWeight: 600, color: "#fff" }}
          inputStyle={{ fontSize: 20, fontWeight: 600, color: "#fff", backgroundColor: "#141414" }}
        />
        <ChevronRight size={15} color="#555" />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: "#555" }}>
        <span>Суточное изменение</span>
        <EditableField
          value={daily}
          onChange={onDailyChange}
          style={{ fontSize: 13, color: "#4ade80" }}
          inputStyle={{ fontSize: 13, color: "#4ade80", backgroundColor: "#141414" }}
        />
      </div>
    </div>
  );
}

function TabBtn({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      flex: 1,
      padding: "14px 12px",
      border: "none",
      background: "none",
      cursor: "pointer",
      fontSize: 13,
      fontWeight: active ? 600 : 400,
      color: active ? "#fff" : "#555",
      borderBottom: active ? "2px solid #fff" : "2px solid transparent",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    }}>
      {label}
    </button>
  );
}

function MexcLogo() {
  return (
    <svg width="90" height="28" viewBox="0 0 90 28" fill="none">
      <path d="M4 22 L10 8 L16 16 L22 8 L28 22" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <text x="34" y="21" fill="white" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="-0.5">MEXC</text>
    </svg>
  );
}
