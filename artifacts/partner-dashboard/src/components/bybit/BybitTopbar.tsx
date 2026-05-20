import { useState } from "react";
import { Globe, ChevronDown, User, LogOut, Shield } from "lucide-react";

export default function BybitTopbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{
      height: 56,
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e8e8e8",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      padding: "0 24px",
      gap: 16,
      position: "relative",
    }}>
      {/* Language */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        border: "1px solid #d0d0d0",
        borderRadius: 20,
        padding: "5px 12px",
        cursor: "pointer",
        fontSize: 13,
        color: "#333",
        gap: 6,
      }}>
        <Globe size={14} color="#555" />
        <span>EN</span>
      </div>

      {/* Avatar */}
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          backgroundColor: "#e8e8e8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          position: "relative",
        }}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <User size={18} color="#888" />

        {/* Dropdown */}
        {menuOpen && (
          <div style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            width: 180,
            backgroundColor: "#ffffff",
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            border: "1px solid #ebebeb",
            zIndex: 200,
            overflow: "hidden",
          }}>
            <div style={{
              padding: "10px 16px",
              fontSize: 12,
              color: "#aaa",
              borderBottom: "1px solid #f0f0f0",
              fontWeight: 500,
              letterSpacing: "0.03em",
            }}>Account</div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              cursor: "pointer",
              fontSize: 14,
              color: "#1a1a1a",
            }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "#f7f7f7"}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
            >
              <Shield size={15} color="#555" />
              <span>Account Security</span>
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              cursor: "pointer",
              fontSize: 14,
              color: "#e04040",
            }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "#f7f7f7"}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "transparent"}
            >
              <LogOut size={15} color="#e04040" />
              <span>Logout</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
