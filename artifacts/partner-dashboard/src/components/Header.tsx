import { Download, Headphones, Lightbulb, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Обзор", active: true, badge: null, hasDropdown: false },
  { label: "Пользователи", active: false, badge: null, hasDropdown: false },
  { label: "Ссылки", active: false, badge: null, hasDropdown: false },
  { label: "Аналитика", active: false, badge: "Новинка", hasDropdown: true },
  { label: "Инструменты роста", active: false, badge: "Новинка", hasDropdown: true },
  { label: "Кампании", active: false, badge: "Новинка", hasDropdown: true },
];

interface Props {
  onSwitch: () => void;
}

export default function Header({ onSwitch }: Props) {
  return (
    <header style={{
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e8e8e8",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        gap: 0,
        height: 52,
      }}>
        {/* Brand */}
        <div
          onClick={onSwitch}
          style={{
            display: "flex",
            alignItems: "center",
            paddingRight: 20,
            borderRight: "1px solid #e8e8e8",
            marginRight: 8,
            height: "100%",
            cursor: "pointer",
          }}>
          <span style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#1a1a1a",
            letterSpacing: "-0.01em",
          }}>Партнер</span>
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", alignItems: "center", flex: 1, height: "100%", gap: 0 }}>
          {navItems.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </nav>

        {/* Right icons */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <IconBtn>
            <Download size={18} color="#555" />
          </IconBtn>
          <IconBtn>
            <Headphones size={18} color="#555" />
          </IconBtn>
          <IconBtn>
            <Lightbulb size={18} color="#555" />
          </IconBtn>
        </div>
      </div>
    </header>
  );
}

function NavItem({
  label,
  active,
  badge,
  hasDropdown,
}: {
  label: string;
  active: boolean;
  badge: string | null;
  hasDropdown: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "0 12px",
        height: "100%",
        cursor: "pointer",
        position: "relative",
        borderBottom: active ? "2px solid #1a1a1a" : "2px solid transparent",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontSize: 14,
          fontWeight: active ? 600 : 400,
          color: active ? "#1a1a1a" : "#555",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      {badge && (
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "#2dc84d",
            padding: "1px 6px",
            borderRadius: 4,
            lineHeight: "16px",
          }}
        >
          {badge}
        </span>
      )}
      {hasDropdown && (
        <ChevronDown size={14} color="#555" style={{ marginLeft: 2 }} />
      )}
    </div>
  );
}

function IconBtn({ children }: { children: React.ReactNode }) {
  return (
    <button
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 6,
      }}
    >
      {children}
    </button>
  );
}
