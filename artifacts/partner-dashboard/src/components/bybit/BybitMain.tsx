import { useState } from "react";
import { ArrowRight } from "lucide-react";
import EditableField from "../EditableField";
import { useAppData } from "../../context/DataContext";

const timePeriods = ["24H", "7D", "1M", "1Y", "All"];

export default function BybitMain() {
  const [activePeriod, setActivePeriod] = useState("1M");
  const { data, setBybit, updateBybitTransaction } = useAppData();
  const b = data.bybit;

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
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>Account Overview</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#888" }}>
              <span>Data from&nbsp;</span>
              <EditableField value={b.dateFrom} onChange={(v) => setBybit("dateFrom", v)} style={{ fontSize: 12, color: "#888" }} inputStyle={{ fontSize: 12, color: "#888" }} />
              <span>&nbsp;-&nbsp;</span>
              <EditableField value={b.dateTo} onChange={(v) => setBybit("dateTo", v)} style={{ fontSize: 12, color: "#888" }} inputStyle={{ fontSize: 12, color: "#888" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 2 }}>
            {timePeriods.map((p) => (
              <button key={p} onClick={() => setActivePeriod(p)} style={{
                padding: "4px 10px", border: "none", background: "none", cursor: "pointer",
                fontSize: 13, fontWeight: activePeriod === p ? 600 : 400,
                color: activePeriod === p ? "#f7931a" : "#888",
                borderBottom: activePeriod === p ? "2px solid #f7931a" : "2px solid transparent",
                borderRadius: 0,
              }}>{p}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 24 }}>
          <StatRow label="No. of Sign-ups" value={b.signups} onChange={(v) => setBybit("signups", v)} />
          <StatRow label="Clients' Trading Volume" value={b.tradingVolume} suffix="USDT" onChange={(v) => setBybit("tradingVolume", v)} />
          <StatRow label="No. of First Time Deposits" value={b.firstDeposits} onChange={(v) => setBybit("firstDeposits", v)} />
          <StatRow label="Clients Who Traded" value={b.clientsTraded} onChange={(v) => setBybit("clientsTraded", v)} />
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
          <EditableField value={b.balance} onChange={(v) => setBybit("balance", v)}
            style={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}
            inputStyle={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a" }} />
          <span style={{ fontSize: 14, color: "#888", fontWeight: 500 }}>USDT</span>
        </div>
        <div style={{ fontSize: 12, color: "#aaa", marginBottom: 20 }}>
          ≈ <EditableField value={b.balanceUSD} onChange={(v) => setBybit("balanceUSD", v)}
            style={{ fontSize: 12, color: "#aaa", display: "inline" }}
            inputStyle={{ fontSize: 12, color: "#aaa" }} /> USD pending
        </div>

        {/* Recent Transactions */}
        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>Recent Transactions</div>
          {b.transactions.map((tx) => (
            <div key={tx.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", backgroundColor: tx.iconColor,
                flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>{tx.sign}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#333", flex: 1, flexWrap: "wrap" }}>
                <span style={{ color: tx.sign === "+" ? "#1a9e47" : "#888" }}>{tx.sign}</span>
                <EditableField value={tx.amount} onChange={(v) => updateBybitTransaction(tx.id, "amount", v)}
                  style={{ fontSize: 13, color: "#1a1a1a", fontWeight: 500 }}
                  inputStyle={{ fontSize: 13, fontWeight: 500 }} />
                <EditableField value={tx.currency} onChange={(v) => updateBybitTransaction(tx.id, "currency", v)}
                  style={{ fontSize: 13, color: "#888" }}
                  inputStyle={{ fontSize: 13, color: "#888" }} />
                <span style={{ color: "#ccc" }}>•</span>
                <EditableField value={tx.type} onChange={(v) => updateBybitTransaction(tx.id, "type", v)}
                  style={{ fontSize: 13, color: "#888" }}
                  inputStyle={{ fontSize: 13, color: "#888" }} />
              </div>
            </div>
          ))}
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
            <EditableField value={b.referralCode} onChange={(v) => setBybit("referralCode", v)}
              style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", letterSpacing: "0.02em", display: "block" }}
              inputStyle={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", letterSpacing: "0.02em" }} />
          </div>
          <button style={{
            padding: "10px 24px", border: "1px solid #d0d0d0", borderRadius: 6,
            background: "#fff", cursor: "pointer", fontSize: 14, color: "#1a1a1a", fontWeight: 500, flexShrink: 0,
          }}>Personalize</button>
        </div>

        <div style={{ marginTop: 20, borderTop: "1px solid #f0f0f0", paddingTop: 16 }}>
          <div style={{ fontSize: 12, color: "#aaa", marginBottom: 6, fontWeight: 500 }}>Referral Link(My Sign-Up Page)</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <EditableField value={b.referralLink} onChange={(v) => setBybit("referralLink", v)}
              style={{ fontSize: 14, color: "#1a1a1a" }}
              inputStyle={{ fontSize: 14, color: "#1a1a1a" }} />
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
          <EditableField value={b.commissionProfits} onChange={(v) => setBybit("commissionProfits", v)}
            style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}
            inputStyle={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }} />
        </div>
        <div>
          <span style={{ fontSize: 14, color: "#555" }}>Your Sub-Affiliates' Earnings: </span>
          <EditableField value={b.commissionSubMin} onChange={(v) => setBybit("commissionSubMin", v)}
            style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}
            inputStyle={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}> - </span>
          <EditableField value={b.commissionSubMax} onChange={(v) => setBybit("commissionSubMax", v)}
            style={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }}
            inputStyle={{ fontSize: 14, fontWeight: 600, color: "#f7931a" }} />
        </div>
      </div>
    </main>
  );
}

function StatRow({ label, value, suffix, onChange }: { label: string; value: string; suffix?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <EditableField value={value} onChange={onChange}
          style={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a", lineHeight: 1, display: "block" }}
          inputStyle={{ fontSize: 26, fontWeight: 700, color: "#1a1a1a" }} />
        {suffix && <span style={{ fontSize: 13, color: "#888" }}>{suffix}</span>}
      </div>
    </div>
  );
}
