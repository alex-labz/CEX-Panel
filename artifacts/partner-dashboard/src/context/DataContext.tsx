import { createContext, useContext, useState } from "react";

interface PartnerData {
  lastUpdate: string;
  dateFrom: string;
  dateTo: string;
  commissions: string;
  tradingVolume: string;
  deposit: string;
  invited: string;
  traders: string;
  firstDeals: string;
}

interface BybitData {
  dateFrom: string;
  dateTo: string;
  signups: string;
  tradingVolume: string;
  firstDeposits: string;
  clientsTraded: string;
  balance: string;
  referralCode: string;
  referralLink: string;
  commissionProfits: string;
  commissionSubMin: string;
  commissionSubMax: string;
}

interface AppData {
  partner: PartnerData;
  bybit: BybitData;
}

interface DataContextType {
  data: AppData;
  setPartner: (key: keyof PartnerData, value: string) => void;
  setBybit: (key: keyof BybitData, value: string) => void;
}

const defaultData: AppData = {
  partner: {
    lastUpdate: "04.03.2026, 17:57",
    dateFrom: "2026-02-02",
    dateTo: "2026-03-03 (UTC+8)",
    commissions: "11,836.00",
    tradingVolume: "64,654,632.1",
    deposit: "1,418,083.54",
    invited: "2145",
    traders: "1456",
    firstDeals: "985",
  },
  bybit: {
    dateFrom: "2026-02-18",
    dateTo: "2026-03-17",
    signups: "2025",
    tradingVolume: "81,485,255.3",
    firstDeposits: "998",
    clientsTraded: "1678",
    balance: "0",
    referralCode: "ORYB4QN",
    referralLink: "https://partner.bybit.com/b/ORYB...",
    commissionProfits: "35%",
    commissionSubMin: "0%",
    commissionSubMax: "10%",
  },
};

const DataContext = createContext<DataContextType>({
  data: defaultData,
  setPartner: () => {},
  setBybit: () => {},
});

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(defaultData);

  const setPartner = (key: keyof PartnerData, value: string) => {
    setData((prev) => ({ ...prev, partner: { ...prev.partner, [key]: value } }));
  };

  const setBybit = (key: keyof BybitData, value: string) => {
    setData((prev) => ({ ...prev, bybit: { ...prev.bybit, [key]: value } }));
  };

  return (
    <DataContext.Provider value={{ data, setPartner, setBybit }}>
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  return useContext(DataContext);
}
