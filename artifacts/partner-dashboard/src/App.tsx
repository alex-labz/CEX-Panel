import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import BybitDashboard from "./pages/BybitDashboard";
import PanelSelector from "./components/PanelSelector";
import "./index.css";

export type PanelId = "partner" | "bybit";

function App() {
  const [selected, setSelected] = useState<PanelId | null>(null);

  if (!selected) {
    return <PanelSelector onSelect={setSelected} />;
  }

  if (selected === "bybit") {
    return <BybitDashboard onSwitch={() => setSelected(null)} />;
  }

  return <Dashboard onSwitch={() => setSelected(null)} />;
}

export default App;
