import BybitSidebar from "../components/bybit/BybitSidebar";
import BybitTopbar from "../components/bybit/BybitTopbar";
import BybitMain from "../components/bybit/BybitMain";

interface Props {
  onSwitch: () => void;
}

export default function BybitDashboard({ onSwitch }: Props) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      backgroundColor: "#f5f5f7",
    }}>
      <BybitSidebar onSwitch={onSwitch} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BybitTopbar />
        <BybitMain />
      </div>
    </div>
  );
}
