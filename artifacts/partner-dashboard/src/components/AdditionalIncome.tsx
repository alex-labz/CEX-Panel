import { MapPin } from "lucide-react";

export default function AdditionalIncome() {
  return (
    <section>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", marginBottom: 16 }}>
        Дополнительные способы получения дохода
      </h2>

      <div style={{
        backgroundColor: "#fff",
        borderRadius: 10,
        border: "1px solid #e8e8e8",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        maxWidth: 380,
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          border: "1px solid #d0d0d0",
          borderRadius: 20,
          padding: "6px 14px",
          fontSize: 13,
          color: "#444",
          cursor: "pointer",
          backgroundColor: "#fafafa",
        }}>
          <MapPin size={14} color="#666" />
          <span>Привязанные адреса (0/2)</span>
        </div>
      </div>
    </section>
  );
}
