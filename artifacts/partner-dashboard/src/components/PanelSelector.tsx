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
      <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", marginBottom: 8 }}>
        Выберите панель
      </h1>
      <p style={{ fontSize: 14, color: "#888", marginBottom: 40 }}>
        Выберите одну из доступных партнёрских панелей
      </p>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
        {/* Panel 1 – Партнер */}
        <PanelCard
          onClick={() => onSelect("partner")}
          preview={<PartnerPreview />}
          title="Партнер"
          subtitle="Русскоязычная панель"
          accentColor="#2dc84d"
          previewHeight={210}
        />

        {/* Panel 2 – Bybit Affiliates */}
        <PanelCard
          onClick={() => onSelect("bybit")}
          preview={<BybitPreview />}
          title="Bybit Affiliates"
          subtitle="English panel"
          accentColor="#f7931a"
          previewHeight={210}
        />

        {/* Panel 3 – Bybit Mobile */}
        <PanelCard
          onClick={() => onSelect("bybit-mobile")}
          preview={<MobilePreview />}
          title="Bybit Mobile"
          subtitle="Mobile view"
          accentColor="#f7931a"
          previewHeight={280}
        />
      </div>
    </div>
  );
}

function PanelCard({
  onClick,
  preview,
  title,
  subtitle,
  accentColor,
  previewHeight,
}: {
  onClick: () => void;
  preview: React.ReactNode;
  title: string;
  subtitle: string;
  accentColor: string;
  previewHeight: number;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: 0,
      }}
    >
      <div
        style={{
          width: 320,
          height: previewHeight,
          borderRadius: 12,
          overflow: "hidden",
          border: "2px solid #e0e0e0",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          transition: "box-shadow 0.2s, border-color 0.2s",
          backgroundColor: "#fff",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.15)";
          (e.currentTarget as HTMLDivElement).style.borderColor = accentColor;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
          (e.currentTarget as HTMLDivElement).style.borderColor = "#e0e0e0";
        }}
      >
        {preview}
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a" }}>{title}</div>
        <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{subtitle}</div>
      </div>
    </button>
  );
}

function PartnerPreview() {
  return (
    <div style={{ width: "100%", height: "100%", transform: "scale(0.45)", transformOrigin: "top left", width: 711, height: 467 }}>
      <div style={{ background: "#fff", borderBottom: "1px solid #e8e8e8", height: 52, display: "flex", alignItems: "center", padding: "0 24px", gap: 20 }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>Партнер</span>
        <div style={{ width: 1, height: 30, background: "#e8e8e8" }} />
        <span style={{ fontSize: 14, fontWeight: 600, borderBottom: "2px solid #1a1a1a", paddingBottom: 4 }}>Обзор</span>
        <span style={{ fontSize: 14, color: "#888" }}>Пользователи</span>
        <span style={{ fontSize: 14, color: "#888" }}>Ссылки</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <span style={{ fontSize: 14, color: "#888" }}>Аналитика</span>
          <span style={{ fontSize: 10, background: "#2dc84d", color: "#fff", borderRadius: 3, padding: "1px 5px" }}>Новинка</span>
        </div>
      </div>
      <div style={{ background: "#f5f5f5", padding: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Статистика</div>
        <div style={{ fontSize: 11, color: "#888", marginBottom: 12 }}>Последнее обновление: 04.03.2026, 17:57</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
          <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "12px 14px", gridRow: "1/3" }}>
            <div style={{ fontSize: 10, color: "#888" }}>Комиссионные (USDT)</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 6 }}>11,836.00</div>
          </div>
          {[["Объем торговли", "64,654,632.1"], ["Депозит (USDT)", "1,418,083.54"], ["Приглашенные", "2145"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "10px 12px" }}>
              <div style={{ fontSize: 9, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{v}</div>
            </div>
          ))}
          {[["Трейдеры", "1456"], ["Первые сделки", "985"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 8, border: "1px solid #e8e8e8", padding: "10px 12px" }}>
              <div style={{ fontSize: 9, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>{v}</div>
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
      <div style={{ width: 90, background: "#111", height: "100%", padding: "12px 0", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "0 12px", marginBottom: 16 }}>
          <span style={{ color: "#fff", fontWeight: 900, fontSize: 11 }}>BYBIT</span>
          <span style={{ color: "#aaa", fontSize: 8, fontWeight: 300, display: "block" }}>AFFILIATES</span>
        </div>
        {["Overview", "Commissions", "Campaigns", "Academy"].map((item, i) => (
          <div key={item} style={{ padding: "8px 12px", fontSize: 9, color: i === 0 ? "#fff" : "#aaa", borderLeft: i === 0 ? "3px solid #f7931a" : "3px solid transparent" }}>{item}</div>
        ))}
      </div>
      <div style={{ flex: 1, background: "#f9f9f9", padding: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>Account Overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
          {[["No. of Sign-ups", "2025"], ["Trading Volume", "81,485,255.3"]].map(([l, v]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 6, border: "1px solid #e8e8e8", padding: "8px 10px" }}>
              <div style={{ fontSize: 8, color: "#888" }}>{l}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "#fff", borderRadius: 6, border: "1px solid #e8e8e8", padding: "8px 10px" }}>
          <div style={{ fontSize: 8, color: "#888", marginBottom: 2 }}>Referral Code</div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>ORYB4QN</div>
        </div>
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "#f0f0f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 160, height: 260, backgroundColor: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }}>
        {/* Mini phone header */}
        <div style={{ padding: "8px 12px 6px", borderBottom: "1px solid #f0f0f0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 1 }}>
              <span style={{ fontWeight: 900, fontSize: 9 }}>BYB</span>
              <span style={{ fontWeight: 900, fontSize: 9, color: "#f7931a" }}>I</span>
              <span style={{ fontWeight: 900, fontSize: 9 }}>T</span>
              <span style={{ fontSize: 7, color: "#888", marginLeft: 3 }}>AFFILIATES</span>
            </div>
            <div style={{ width: 12, height: 8, display: "flex", flexDirection: "column", gap: 2 }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ height: 1.5, backgroundColor: "#333", borderRadius: 1 }} />)}
            </div>
          </div>
        </div>
        <div style={{ padding: "10px 10px 0", background: "#f7f7f9", height: "100%" }}>
          <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>Dashboard</div>
          <div style={{ background: "#fff", borderRadius: 8, padding: "8px 8px", marginBottom: 6 }}>
            <div style={{ fontSize: 7, fontWeight: 700, marginBottom: 6 }}>Account Overview</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              {[["Registrations", "616"], ["Trading Vol.", "14,311,279"]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ fontSize: 6, color: "#aaa" }}>{l}</div>
                  <div style={{ fontSize: 10, fontWeight: 700 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "#fff", borderRadius: 8, padding: "8px 8px" }}>
            <div style={{ fontSize: 7, fontWeight: 700, marginBottom: 4 }}>Account Balance</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>≈ 26.341 <span style={{ fontSize: 8, color: "#888", fontWeight: 400 }}>USDT</span></div>
            <div style={{ fontSize: 6, color: "#aaa", marginTop: 2 }}>Referral Code</div>
            <div style={{ fontSize: 10, fontWeight: 800 }}>DWPJ7MR</div>
          </div>
        </div>
      </div>
    </div>
  );
}
