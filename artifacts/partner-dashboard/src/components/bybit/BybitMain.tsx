import { useState } from "react";
import { Calendar, ArrowRight } from "lucide-react";

const timePeriods = ["24H", "7D", "1M", "1Y", "All"];

export default function BybitMain() {
  const [activePeriod, setActivePeriod] = useState("1M");

  return (
    <main style={{
      flex: 1,
      padding: 24,
      display: "grid",
      gridTemplateColumns: "1fr 400px",
      gridTemplateRows: "auto auto",
      gap: 16,
      alignContent: "start",
    }}>
      {/* Account Overview */}
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        border: "1px solid #e8e8e8",
        padding: "20px 24px",
      }}>
        {/* Title + period */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>Account Overview</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#888" }}>
              <span>Data from 2026-02-18 - 2026-03-17</span>
              <Calendar size={13} color="#aaa" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 2 }}>
            {timePeriods.map((p) => (
              <button
                key={p}
                onClick={() => setActivePeriod(p)}
                style={{
                  padding: "4px 10px",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: activePeriod === p ? 600 : 400,
                  color: activePeriod === p ? "#f7931a" : "#888",
                  borderBottom: activePeriod === p ? "2px solid #f7931a" : "2px solid transparent",
                  borderRadius: 0,
                }}
              >{p}</button>
            ))}
          </div>
        </div>

        {/* Stats grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          marginTop: 24,
        }}>
          <StatRow label="No. of Sign-ups" value="2025" />
          <StatRow label="Clients' Trading Volume" value="81,485,255.3" suffix="USDT" />
          <StatRow label="No. of First Time Deposits" value="998" />
          <StatRow label="Clients Who Traded" value="1678" />
        </div>
      </div>

      {/* Account Balance */}
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        border: "1px solid #e8e8e8",
        padding: "20px 24px",
        gridRow: "1",
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 20 }}>Account Balance</h2>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 13, color: "#888" }}>≈</span>
          <span style={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a" }}>0</span>
          <span style={{ fontSize: 14, color: "#888", fontWeight: 500 }}>USDT</span>
        </div>
        <div style={{ fontSize: 12, color: "#aaa", marginBottom: 24 }}>≈ 0 USDT pending</div>

        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 16 }}>Recent Transactions</div>
          <div style={{ textAlign: "center", color: "#bbb", fontSize: 13, padding: "20px 0" }}>no data</div>
        </div>
      </div>

      {/* My Promotion Tools */}
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        border: "1px solid #e8e8e8",
        padding: "20px 24px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>My Promotion Tools</h2>
          <div style={{ display: "flex", gap: 16, fontSize: 13 }}>
            <span style={{ color: "#f7931a", cursor: "pointer", fontWeight: 500 }}>Manage</span>
            <span style={{ color: "#f7931a", cursor: "pointer", fontWeight: 500 }}>Invite Sub-Affiliates</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "#aaa", marginBottom: 6, fontWeight: 500 }}>Referral Code</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", letterSpacing: "0.02em" }}>ORYB4QN</div>
          </div>
          <button style={{
            padding: "10px 24px",
            border: "1px solid #d0d0d0",
            borderRadius: 6,
            background: "#fff",
            cursor: "pointer",
            fontSize: 14,
            color: "#1a1a1a",
            fontWeight: 500,
            flexShrink: 0,
          }}>Personalize</button>
        </div>

        <div style={{ marginTop: 20, borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
          <div style={{ fontSize: 12, color: "#aaa", marginBottom: 6, fontWeight: 500 }}>
            Referral Link(My Sign-Up Page)
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 14, color: "#1a1a1a" }}>https://partner.bybit.com/b/ORYB...</span>
            <ArrowRight size={16} color="#888" />
          </div>
        </div>
      </div>

      {/* My Commission Tier */}
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: 10,
        border: "1px solid #e8e8e8",
        padding: "20px 24px",
      }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 20 }}>My Commission Tier</h2>

        <div style={{ marginBottom: 14 }}>
          <span style={{ fontSize: 14, color: "#555" }}>Profits From Your Clients' Trades: </span>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}>35%</span>
        </div>
        <div>
          <span style={{ fontSize: 14, color: "#555" }}>Your Sub-Affiliates' Earnings: </span>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}>0% - 10%</span>
        </div>
      </div>
    </main>
  );
}

function StatRow({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>{value}</span>
        {suffix && <span style={{ fontSize: 13, color: "#888" }}>{suffix}</span>}
      </div>
    </div>
  );
}
