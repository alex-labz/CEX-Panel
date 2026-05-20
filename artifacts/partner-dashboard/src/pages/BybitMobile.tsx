import { useState } from "react";
import { Menu } from "lucide-react";
import EditableField from "../components/EditableField";
import { useAppData } from "../context/DataContext";

const timePeriods = ["1 month", "1 y", "All"];

interface Props {
  onSwitch: () => void;
}

export default function BybitMobile({ onSwitch }: Props) {
  const [activePeriod, setActivePeriod] = useState("1 month");
  const { data, setMobile, updateMobileTransaction } = useAppData();
  const m = data.mobile;

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f7f7f9",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* App header */}
      <div style={{
        padding: "14px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
        borderBottom: "1px solid #f0f0f0",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div onClick={onSwitch} style={{ cursor: "pointer", display: "flex", alignItems: "baseline", gap: 1 }}>
          <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: "-0.5px" }}>BYB</span>
          <span style={{ fontWeight: 900, fontSize: 20, color: "#f7931a" }}>I</span>
          <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: "-0.5px" }}>T</span>
          <span style={{ fontSize: 13, color: "#888", marginLeft: 8, fontWeight: 400, letterSpacing: "0.05em" }}>AFFILIATES</span>
        </div>
        <Menu size={22} color="#333" />
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "20px 16px 40px" }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a", marginBottom: 16 }}>Dashboard</h1>

        {/* Account Overview card */}
        <div style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: "18px 16px",
          marginBottom: 12,
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>Account Overview</div>
              <div style={{ fontSize: 12, color: "#888", display: "flex", alignItems: "center", gap: 3, flexWrap: "nowrap", whiteSpace: "nowrap" }}>
                <span>Data for&nbsp;</span>
                <EditableField value={m.dateFrom} onChange={(v) => setMobile("dateFrom", v)}
                  style={{ fontSize: 12, color: "#888", whiteSpace: "nowrap" }} inputStyle={{ fontSize: 12, color: "#888" }} />
                <span>&nbsp;-&nbsp;</span>
                <EditableField value={m.dateTo} onChange={(v) => setMobile("dateTo", v)}
                  style={{ fontSize: 12, color: "#888", whiteSpace: "nowrap" }} inputStyle={{ fontSize: 12, color: "#888" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              {timePeriods.map((p) => (
                <button key={p} onClick={() => setActivePeriod(p)} style={{
                  padding: "4px 10px", border: "none", cursor: "pointer", fontSize: 12,
                  fontWeight: activePeriod === p ? 600 : 400,
                  color: activePeriod === p ? "#fff" : "#888",
                  backgroundColor: activePeriod === p ? "#f7931a" : "transparent",
                  borderRadius: 8,
                  whiteSpace: "nowrap",
                }}>{p}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 20 }}>
            <MobileStat label="Number of Registrations" value={m.signups} onChange={(v) => setMobile("signups", v)} />
            <MobileStat label="Client Trading Volume" value={m.tradingVolume} suffix="USDT" onChange={(v) => setMobile("tradingVolume", v)} />
            <MobileStat label="Number of Users Who Made Their First Deposit" value={m.firstDeposits} onChange={(v) => setMobile("firstDeposits", v)} />
            <MobileStat label="Clients Who Made Trades" value={m.clientsTraded} onChange={(v) => setMobile("clientsTraded", v)} />
          </div>
        </div>

        {/* Account Balance card */}
        <div style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: "18px 16px",
          marginBottom: 12,
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 16 }}>Account Balance</div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
            <span style={{ fontSize: 15, color: "#888" }}>≈</span>
            <EditableField value={m.balance} onChange={(v) => setMobile("balance", v)}
              style={{ fontSize: 30, fontWeight: 700, color: "#1a1a1a" }}
              inputStyle={{ fontSize: 30, fontWeight: 700, color: "#1a1a1a" }} />
            <span style={{ fontSize: 14, color: "#888" }}>USDT</span>
          </div>
          <div style={{ fontSize: 12, color: "#aaa", marginBottom: 20 }}>
            ≈ <EditableField value={m.balanceUSD} onChange={(v) => setMobile("balanceUSD", v)}
              style={{ fontSize: 12, color: "#aaa", display: "inline" }}
              inputStyle={{ fontSize: 12, color: "#aaa" }} /> USD Estimate
          </div>

          <div style={{ fontSize: 13, color: "#888", marginBottom: 12 }}>Recent Transactions</div>
          {m.transactions.map((tx) => (
            <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, flex: 1, flexWrap: "wrap" }}>
                <span style={{ color: tx.sign === "+" ? "#1a9e47" : "#555", fontWeight: 600 }}>{tx.sign}</span>
                <EditableField value={tx.amount} onChange={(v) => updateMobileTransaction(tx.id, "amount", v)}
                  style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a" }}
                  inputStyle={{ fontSize: 13, fontWeight: 600 }} />
                <EditableField value={tx.currency} onChange={(v) => updateMobileTransaction(tx.id, "currency", v)}
                  style={{ fontSize: 13, color: "#888" }}
                  inputStyle={{ fontSize: 13, color: "#888" }} />
                <span style={{ color: "#ccc" }}>•</span>
                <EditableField value={tx.type} onChange={(v) => updateMobileTransaction(tx.id, "type", v)}
                  style={{ fontSize: 13, color: "#888" }}
                  inputStyle={{ fontSize: 13, color: "#888" }} />
              </div>
            </div>
          ))}

          <button style={{
            width: "100%", padding: "13px 0", marginTop: 8,
            border: "1.5px solid #e0e0e0", borderRadius: 24,
            background: "#fff", cursor: "pointer",
            fontSize: 14, fontWeight: 500, color: "#1a1a1a",
          }}>
            View Balance
          </button>
        </div>

        {/* My Tools for Promotion */}
        <div style={{
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: "18px 16px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 10 }}>My Tools for Promotion</div>
          <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
            <span style={{ color: "#f7931a", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Manage</span>
            <span style={{ color: "#f7931a", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Invite Sub-Affiliates</span>
          </div>
          <div style={{ fontSize: 11, color: "#aaa", marginBottom: 6, fontWeight: 500 }}>Referral Code</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <EditableField value={m.referralCode} onChange={(v) => setMobile("referralCode", v)}
              style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", letterSpacing: "0.02em" }}
              inputStyle={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a" }} />
            <div style={{
              padding: "8px 14px",
              border: "1px solid #e0e0e0",
              borderRadius: 10,
              fontSize: 12,
              color: "#555",
              whiteSpace: "nowrap",
            }}>affiliates.bybit.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileStat({ label, value, suffix, onChange }: { label: string; value: string; suffix?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: "#aaa", marginBottom: 6, lineHeight: 1.4 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, flexWrap: "wrap" }}>
        <EditableField value={value} onChange={onChange}
          style={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}
          inputStyle={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a" }} />
        {suffix && <span style={{ fontSize: 11, color: "#888" }}>{suffix}</span>}
      </div>
    </div>
  );
}
