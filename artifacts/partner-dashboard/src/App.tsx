import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import BybitDashboard from "./pages/BybitDashboard";
import BybitMobile from "./pages/BybitMobile";
import MexcMobile from "./pages/MexcMobile";
import BitunixMobile from "./pages/BitunixMobile";
import WeexMobile from "./pages/WeexMobile";
import BingxMobile from "./pages/BingxMobile";
import PanelSelector from "./components/PanelSelector";
import { DataProvider } from "./context/DataContext";
import "./index.css";

export type PanelId = "partner" | "bybit" | "bybit-mobile" | "mexc-mobile" | "bitunix-mobile" | "weex-mobile" | "bingx-mobile";

const PANEL_KEY = "selected_panel";

function App() {
  const [selected, setSelected] = useState<PanelId | null>(() => {
    const saved = localStorage.getItem(PANEL_KEY);
    return (saved as PanelId) || null;
  });

  const handleSelect = (id: PanelId) => {
    localStorage.setItem(PANEL_KEY, id);
    setSelected(id);
  };

  const handleSwitch = () => {
    localStorage.removeItem(PANEL_KEY);
    setSelected(null);
  };

  return (
    <DataProvider>
      {!selected && <PanelSelector onSelect={handleSelect} />}
      {selected === "bybit" && <BybitDashboard onSwitch={handleSwitch} />}
      {selected === "partner" && <Dashboard onSwitch={handleSwitch} />}
      {selected === "bybit-mobile" && <BybitMobile onSwitch={handleSwitch} />}
      {selected === "mexc-mobile" && <MexcMobile onSwitch={handleSwitch} />}
      {selected === "bitunix-mobile" && <BitunixMobile onSwitch={handleSwitch} />}
      {selected === "weex-mobile" && <WeexMobile onSwitch={handleSwitch} />}
      {selected === "bingx-mobile" && <BingxMobile onSwitch={handleSwitch} />}
    </DataProvider>
  );
}

export default App;
