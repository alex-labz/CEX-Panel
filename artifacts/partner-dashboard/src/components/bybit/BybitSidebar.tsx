import {
  LayoutDashboard,
  Wallet,
  DollarSign,
  Wrench,
  Megaphone,
  Users,
  BarChart2,
  CreditCard,
  GraduationCap,
  FileText,
  ChevronLeft,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", active: true, hasDropdown: false },
  { icon: Wallet, label: "Account Balance", active: false, hasDropdown: false },
  { icon: DollarSign, label: "Commissions", active: false, hasDropdown: false },
  { icon: Wrench, label: "Promotion Tools", active: false, hasDropdown: true },
  { icon: Megaphone, label: "Campaigns", active: false, hasDropdown: false },
  { icon: Users, label: "Client dashboard", active: false, hasDropdown: false },
  { icon: BarChart2, label: "My Performance", active: false, hasDropdown: true },
  { icon: CreditCard, label: "Card & Pay", active: false, hasDropdown: true },
  { icon: GraduationCap, label: "Academy", active: false, hasDropdown: false },
  { icon: FileText, label: "Resources", active: false, hasDropdown: false },
];

interface Props {
  onSwitch: () => void;
}

export default function BybitSidebar({ onSwitch }: Props) {
  return (
    <aside style={{
      width: 160,
      minHeight: "100vh",
      backgroundColor: "#111111",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      position: "relative",
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 20px 24px", cursor: "pointer" }} onClick={onSwitch}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
          <span style={{
            color: "#ffffff",
            fontWeight: 900,
            fontSize: 20,
            letterSpacing: "-0.5px",
            lineHeight: 1,
          }}>BYBIT</span>
        </div>
        <div style={{
          color: "#999",
          fontSize: 9,
          fontWeight: 400,
          letterSpacing: "0.12em",
          marginTop: 1,
        }}>AFFILIATES</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, paddingBottom: 40 }}>
        {navItems.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Collapse */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "14px 20px",
        borderTop: "1px solid #2a2a2a",
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
      }}>
        <ChevronLeft size={14} color="#666" />
      </div>
    </aside>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  hasDropdown,
}: {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  label: string;
  active: boolean;
  hasDropdown: boolean;
}) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 20px",
      cursor: "pointer",
      borderLeft: active ? "3px solid #f7931a" : "3px solid transparent",
      backgroundColor: active ? "rgba(247,147,26,0.06)" : "transparent",
    }}>
      <Icon size={16} color={active ? "#ffffff" : "#888888"} />
      <span style={{
        fontSize: 13,
        color: active ? "#ffffff" : "#888888",
        flex: 1,
        lineHeight: 1.3,
      }}>{label}</span>
      {hasDropdown && <ChevronDown size={12} color="#555" />}
    </div>
  );
}
