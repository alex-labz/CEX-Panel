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

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", maxWidth: 1320 }}>
        <PanelCard onClick={() => onSelect("partner")} preview={<OkxPreview />} title="OKX Dashboard" subtitle="Русскоязычная панель" accent="#2dc84d" height={210} />
        <PanelCard onClick={() => onSelect("bybit")} preview={<BybitPreview />} title="BYBIT Dashboard" subtitle="English panel" accent="#f7931a" height={210} />
        <PanelCard onClick={() => onSelect("bybit-mobile")} preview={<BybitMobilePreview />} title="BYBIT Mobile" subtitle="Mobile view" accent="#f7931a" height={210} />
        <PanelCard onClick={() => onSelect("mexc-mobile")} preview={<MexcPreview />} title="MEXC Mobile" subtitle="Dark mobile view" accent="#3b82f6" height={210} />
        <PanelCard onClick={() => onSelect("bitunix-mobile")} preview={<BitunixPreview />} title="Bitunix Mobile" subtitle="Green dark mobile" accent="#4ade80" height={210} />
        <PanelCard onClick={() => onSelect("weex-mobile")} preview={<WeexPreview />} title="Weex Mobile" subtitle="Yellow dark mobile" accent="#f5b731" height={210} />
        <PanelCard onClick={() => onSelect("bingx-mobile")} preview={<BingxPreview />} title="BingX Mobile" subtitle="Blue dark mobile" accent="#3b82f6" height={210} />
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

function BitunixPreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#111", color: "#fff" }}>
      <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #222" }}>
        <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#111" }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 800, color: "#4ade80", fontStyle: "italic" }}>Bitunix</span>
        <div style={{ display: "flex", gap: 6 }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 10, height: 1.5, background: "#666", borderRadius: 1 }} />)}
        </div>
      </div>
      <div style={{ padding: "8px 10px" }}>
        <div style={{ fontSize: 7, color: "#888", marginBottom: 6 }}>Обзор данных / Общий обзор</div>
        <div style={{ backgroundColor: "#1a1a1a", borderRadius: 6, padding: "8px 10px", marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 9, fontWeight: 700 }}>Обзор метрик</span>
            <span style={{ fontSize: 7, color: "#666" }}>2026-02-25 ~ 2026-03-26</span>
          </div>
          <div style={{ fontSize: 7, color: "#666", marginBottom: 2 }}>Зарегистрированные пользователи</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>29</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 6 }}>
            {[["Моя комиссия", "164"], ["Комиссия", "278"]].map(([l,v]) => (
              <div key={l}><div style={{ fontSize: 6, color: "#666" }}>{l}</div><div style={{ fontSize: 11, fontWeight: 700 }}>{v}</div></div>
            ))}
          </div>
        </div>
        <div style={{ backgroundColor: "#1a1a1a", borderRadius: 6, padding: "8px 10px" }}>
          <div style={{ fontSize: 7, color: "#666", marginBottom: 2 }}>Мой общий доход (USDT)</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", marginBottom: 6 }}>1,711,307.78</div>
          <svg width="100%" height="40" viewBox="0 0 240 40">
            <path d="M0,35 L20,28 L40,32 L60,10 L80,25 L100,30 L120,28 L140,32 L160,30 L180,32 L200,34 L240,35" fill="none" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="60" cy="10" r="3" fill="#4ade80"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

function WeexPreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#111213", color: "#fff" }}>
      <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "#2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>👤</div>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ fontSize: 12 }}>🔔</span><span style={{ fontSize: 12 }}>🌐</span><span style={{ fontSize: 12 }}>☰</span>
        </div>
      </div>
      <div style={{ padding: "4px 12px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Обзор</div>
        {[
          ["📊", "41180271.06", "Объем торговли фьючерсами (USDT)"],
          ["💵", "9013.37", "Комиссия за торговлю (USDT)"],
          ["👥", "34", "Рефералы"],
          ["📱", "18", "Вкладчики"],
        ].map(([icon, val, label]) => (
          <div key={label} style={{ backgroundColor: "#1c1d1f", borderRadius: 6, padding: "6px 8px", marginBottom: 5, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13 }}>{icon}</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700 }}>{val}</div>
              <div style={{ fontSize: 6.5, color: "#555" }}>{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BingxPreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#0e0f11", color: "#fff" }}>
      <div style={{ padding: "10px 12px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 10, fontWeight: 700 }}>Привет, партнер BingX</span>
        <div style={{ display: "flex", gap: 5 }}>
          <div style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: "#1a1b1e", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 8, color: "#aaa" }}>↻</span>
          </div>
          <div style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: "#1a1b1e", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 8, color: "#aaa" }}>×</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", padding: "0 12px", borderBottom: "1px solid #1e1f22", gap: 10, marginBottom: 8 }}>
        {["Торги", "Конверсия", "Пользов."].map((t, i) => (
          <span key={t} style={{ fontSize: 8, padding: "5px 0", borderBottom: i === 0 ? "2px solid #3b82f6" : "none", color: i === 0 ? "#fff" : "#555", marginBottom: -1 }}>{t}</span>
        ))}
      </div>
      <div style={{ padding: "0 10px" }}>
        <div style={{ backgroundColor: "#141620", borderRadius: 8, padding: "8px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
            {["Сегодня","Вчера","7дн.","30дн."].map(p => (
              <span key={p} style={{ fontSize: 7, padding: "3px 6px", borderRadius: 4, border: "1px solid #2a2b30", color: "#555" }}>{p}</span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4, marginBottom: 8 }}>
            {[["Комиссия", "972.34", "+25.29%", true], ["Объем", "9,898K", "+9.14%", true], ["Трейдеры", "53", "-7.01%", false]].map(([l,v,c,pos]) => (
              <div key={String(l)} style={{ backgroundColor: "#0e0f11", borderRadius: 5, padding: "5px" }}>
                <div style={{ fontSize: 6, color: "#777" }}>{l}</div>
                <div style={{ fontSize: 9, fontWeight: 700 }}>{v}</div>
                <div style={{ fontSize: 6.5, color: pos ? "#4ade80" : "#ef4444" }}>{c}</div>
              </div>
            ))}
          </div>
          <svg width="100%" height="35" viewBox="0 0 240 35">
            <path d="M0,5 L20,12 L35,28 L50,22 L65,5 L80,5 L100,20 L115,18 L130,22 L150,25 L170,28 L190,26 L210,28 L230,29 L240,30" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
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
