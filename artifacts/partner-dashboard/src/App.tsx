import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import BybitDashboard from "./pages/BybitDashboard";
import BybitMobile from "./pages/BybitMobile";
import PanelSelector from "./components/PanelSelector";
import { DataProvider } from "./context/DataContext";
import "./index.css";

export type PanelId = "partner" | "bybit" | "bybit-mobile";

function App() {
  const [selected, setSelected] = useState<PanelId | null>(null);

  return (
    <DataProvider>
      {!selected && <PanelSelector onSelect={setSelected} />}
      {selected === "bybit" && <BybitDashboard onSwitch={() => setSelected(null)} />}
      {selected === "partner" && <Dashboard onSwitch={() => setSelected(null)} />}
      {selected === "bybit-mobile" && <BybitMobile onSwitch={() => setSelected(null)} />}
    </DataProvider>
  );
}

export default App;
