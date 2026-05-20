import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import BybitDashboard from "./pages/BybitDashboard";
import PanelSelector from "./components/PanelSelector";
import { DataProvider } from "./context/DataContext";
import "./index.css";

export type PanelId = "partner" | "bybit";

function App() {
  const [selected, setSelected] = useState<PanelId | null>(null);

  return (
    <DataProvider>
      {!selected && <PanelSelector onSelect={setSelected} />}
      {selected === "bybit" && <BybitDashboard onSwitch={() => setSelected(null)} />}
      {selected === "partner" && <Dashboard onSwitch={() => setSelected(null)} />}
    </DataProvider>
  );
}

export default App;
