import type { PanelId } from "../App";

interface Props {
  onSelect: (id: PanelId) => void;
}

export default function PanelSelector({ onSelect }: Props) {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f0f0f0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      padding: "40px 24px",
    }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", marginBottom: 8 }}>Выберите панель</h1>
      <p style={{ fontSize: 14, color: "#888", marginBottom: 40 }}>Выберите одну из доступных партнёрских панелей</p>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        <PanelCard onClick={() => onSelect("partner")} preview={<OkxPreview />} title="OKX Dashboard" subtitle="Русскоязычная панель" accent="#2dc84d" height={210} />
        <PanelCard onClick={() => onSelect("bybit")} preview={<BybitPreview />} title="BYBIT Dashboard" subtitle="English panel" accent="#f7931a" height={210} />
        <PanelCard onClick={() => onSelect("bybit-mobile")} preview={<BybitMobilePreview />} title="BYBIT Mobile" subtitle="Mobile view" accent="#f7931a" height={210} />
        <PanelCard onClick={() => onSelect("mexc-mobile")} preview={<MexcPreview />} title="MEXC Mobile" subtitle="Dark mobile view" accent="#3b82f6" height={210} />
      </div>
    </div>
  );
}

function PanelCard({ onClick, preview, title, subtitle, accent, height }: {
  onClick: () => void;
  preview: React.ReactNode;
  title: string;
  subtitle: string;
  accent: string;
  height: number;
}) {
  return (
    <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 0 }}>
      <div
        style={{ width: 280, height, borderRadius: 12, overflow: "hidden", border: "2px solid #e0e0e0", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", backgroundColor: "#fff", transition: "box-shadow 0.2s, border-color 0.2s" }}
        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)"; (e.currentTarget as HTMLDivElement).style.borderColor = accent; }}
        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#e0e0e0"; }}
      >
        {preview}
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>{title}</div>
        <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{subtitle}</div>
      </div>
    </button>
  );
}

function OkxPreview() {
  return (
    <div style={{ width: "100%", height: "100%", transform: "scale(0.4)", transformOrigin: "top left", width: 700, height: 525 }}>
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e8e8", height: 52, display: "flex", alignItems: "center", padding: "0 24px", gap: 16 }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>Партнер</span>
        <div style={{ width: 1, height: 30, background: "#e8e8e8" }} />
        <span style={{ fontSize: 14, fontWeight: 600, borderBottom: "2px solid #1a1a1a", paddingBottom: 4 }}>Обзор</span>
        <span style={{ fontSize: 14, color: "#888" }}>Пользователи</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <span style={{ fontSize: 14, color: "#888" }}>Аналитика</span>
          <span style={{ fontSize: 10, background: "#2dc84d", color: "#fff", borderRadius: 3, padding: "1px 5px" }}>Новинка</span>
        </div>
      </div>
      <div style={{ background: "#f5f5f5", padding: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Статистика</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
          <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "12px 14px", gridRow: "1/3" }}>
            <div style={{ fontSize: 10, color: "#888" }}>Комиссионные</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>11,836.00</div>
          </div>
          {[["Объем торговли", "64,654,632"], ["Депозит", "1,418,083"], ["Приглашённые", "2145"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "10px 12px" }}>
              <div style={{ fontSize: 9, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{v}</div>
            </div>
          ))}
          {[["Трейдеры", "1456"], ["Первые сделки", "985"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "10px 12px" }}>
              <div style={{ fontSize: 9, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BybitPreview() {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex" }}>
      <div style={{ width: 80, background: "#111", height: "100%", padding: "12px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 10px", marginBottom: 14 }}>
          <span style={{ color: "#fff", fontWeight: 900, fontSize: 10 }}>BYBIT</span>
          <span style={{ color: "#aaa", fontSize: 7, display: "block" }}>AFFILIATES</span>
        </div>
        {["Overview", "Commissions", "Campaigns", "Academy"].map((item, i) => (
          <div key={item} style={{ padding: "7px 10px", fontSize: 8, color: i === 0 ? "#fff" : "#666", borderLeft: i === 0 ? "2px solid #f7931a" : "2px solid transparent" }}>{item}</div>
        ))}
      </div>
      <div style={{ flex: 1, background: "#f9f9f9", padding: 12 }}>
        <div style={{ fontSize: 10, fontWeight: 700, marginBottom: 8 }}>Account Overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 6 }}>
          {[["Sign-ups", "2025"], ["Trading Vol.", "81,485,255"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 6, border: "1px solid #e8e8e8", padding: "7px 9px" }}>
              <div style={{ fontSize: 7, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "#fff", borderRadius: 6, border: "1px solid #e8e8e8", padding: "7px 9px" }}>
          <div style={{ fontSize: 7, color: "#888" }}>Referral Code</div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>ORYB4QN</div>
        </div>
      </div>
    </div>
  );
}

function BybitMobilePreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#f7f7f9" }}>
      <div style={{ padding: "10px 14px", background: "#fff", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 1 }}>
          <span style={{ fontWeight: 900, fontSize: 12 }}>BYBIT</span>
          <span style={{ fontSize: 8, color: "#888", marginLeft: 4 }}>AFFILIATES</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 14, height: 1.5, background: "#333", borderRadius: 1 }} />)}
        </div>
      </div>
      <div style={{ padding: "14px 14px 0" }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Dashboard</div>
        <div style={{ background: "#fff", borderRadius: 10, padding: "10px 12px", marginBottom: 8 }}>
          <div style={{ fontSize: 8, fontWeight: 700, marginBottom: 8 }}>Account Overview</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["Registrations", "616"], ["Trading Vol.", "14,311,279"]].map(([l, v]) => (
              <div key={l}>
                <div style={{ fontSize: 6.5, color: "#aaa" }}>{l}</div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 10, padding: "10px 12px" }}>
          <div style={{ fontSize: 8, fontWeight: 700, marginBottom: 4 }}>Account Balance</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>≈ 26.341 <span style={{ fontSize: 9, color: "#888", fontWeight: 400 }}>USDT</span></div>
          <div style={{ fontSize: 6.5, color: "#aaa", marginTop: 4 }}>Referral Code</div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>DWPJ7MR</div>
        </div>
      </div>
    </div>
  );
}

function MexcPreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#0a0a0a", color: "#fff" }}>
      <div style={{ padding: "10px 14px 8px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1e1e1e" }}>
        <svg width="60" height="18" viewBox="0 0 60 18" fill="none">
          <path d="M2 14 L6 4 L10 10 L14 4 L18 14" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <text x="22" y="14" fill="white" fontSize="10" fontWeight="800" fontFamily="sans-serif">MEXC</text>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 12, height: 1.5, background: "#666", borderRadius: 1 }} />)}
        </div>
      </div>
      <div style={{ padding: "12px 14px 0" }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Обзор</div>
        <div style={{ fontSize: 8, color: "#777", marginBottom: 4 }}>Ожидающий вывода</div>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>0 <span style={{ fontSize: 10, color: "#888", fontWeight: 400 }}>USDT</span></div>
        {[["Общие комиссионные (USDT)", "0,000000"], ["Рефералы", "0"], ["Торгующие пользователи", "0"]].map(([l, v]) => (
          <div key={l} style={{ background: "#141414", borderRadius: 8, padding: "8px 10px", marginBottom: 6, border: "1px solid #1e1e1e" }}>
            <div style={{ fontSize: 7, color: "#666", marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{v}</div>
            <div style={{ fontSize: 7, color: "#555", marginTop: 4 }}>Суточное изменение <span style={{ color: "#4ade80" }}>+0</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
