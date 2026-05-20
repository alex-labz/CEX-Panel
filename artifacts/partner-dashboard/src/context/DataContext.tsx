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

export interface Transaction {
  id: number;
  sign: "+" | "-";
  amount: string;
  currency: string;
  type: string;
  iconColor: string;
}

interface BybitData {
  dateFrom: string;
  dateTo: string;
  signups: string;
  tradingVolume: string;
  firstDeposits: string;
  clientsTraded: string;
  balance: string;
  balanceUSD: string;
  referralCode: string;
  referralLink: string;
  commissionProfits: string;
  commissionSubMin: string;
  commissionSubMax: string;
  transactions: Transaction[];
}

interface MobileData {
  dateFrom: string;
  dateTo: string;
  signups: string;
  tradingVolume: string;
  firstDeposits: string;
  clientsTraded: string;
  balance: string;
  balanceUSD: string;
  referralCode: string;
  transactions: Transaction[];
}

interface AppData {
  partner: PartnerData;
  bybit: BybitData;
  mobile: MobileData;
}

interface DataContextType {
  data: AppData;
  setPartner: (key: keyof PartnerData, value: string) => void;
  setBybit: (key: keyof BybitData, value: string | Transaction[]) => void;
  setMobile: (key: keyof MobileData, value: string | Transaction[]) => void;
  updateBybitTransaction: (id: number, field: keyof Transaction, value: string) => void;
  updateMobileTransaction: (id: number, field: keyof Transaction, value: string) => void;
}

const defaultTransactions: Transaction[] = [
  { id: 1, sign: "+", amount: "26.341", currency: "USDT", type: "Commission", iconColor: "#2dc84d" },
  { id: 2, sign: "-", amount: "0", currency: "USDT", type: "Withdrawal", iconColor: "#2dc84d" },
  { id: 3, sign: "-", amount: "0", currency: "ETH", type: "Withdrawal", iconColor: "#333" },
];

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
    balanceUSD: "0",
    referralCode: "ORYB4QN",
    referralLink: "https://partner.bybit.com/b/ORYB...",
    commissionProfits: "35%",
    commissionSubMin: "0%",
    commissionSubMax: "10%",
    transactions: [
      { id: 1, sign: "+", amount: "0", currency: "USDT", type: "Commission", iconColor: "#2dc84d" },
      { id: 2, sign: "-", amount: "0", currency: "USDT", type: "Withdrawal", iconColor: "#2dc84d" },
    ],
  },
  mobile: {
    dateFrom: "2026-04-12",
    dateTo: "2026-05-11",
    signups: "616",
    tradingVolume: "14,311,279.81",
    firstDeposits: "572",
    clientsTraded: "544",
    balance: "26.341",
    balanceUSD: "26.34",
    referralCode: "DWPJ7MR",
    transactions: defaultTransactions,
  },
};

const DataContext = createContext<DataContextType>({
  data: defaultData,
  setPartner: () => {},
  setBybit: () => {},
  setMobile: () => {},
  updateBybitTransaction: () => {},
  updateMobileTransaction: () => {},
});

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(defaultData);

  const setPartner = (key: keyof PartnerData, value: string) => {
    setData((prev) => ({ ...prev, partner: { ...prev.partner, [key]: value } }));
  };

  const setBybit = (key: keyof BybitData, value: string | Transaction[]) => {
    setData((prev) => ({ ...prev, bybit: { ...prev.bybit, [key]: value } }));
  };

  const setMobile = (key: keyof MobileData, value: string | Transaction[]) => {
    setData((prev) => ({ ...prev, mobile: { ...prev.mobile, [key]: value } }));
  };

  const updateBybitTransaction = (id: number, field: keyof Transaction, value: string) => {
    setData((prev) => ({
      ...prev,
      bybit: {
        ...prev.bybit,
        transactions: prev.bybit.transactions.map((t) =>
          t.id === id ? { ...t, [field]: value } : t
        ),
      },
    }));
  };

  const updateMobileTransaction = (id: number, field: keyof Transaction, value: string) => {
    setData((prev) => ({
      ...prev,
      mobile: {
        ...prev.mobile,
        transactions: prev.mobile.transactions.map((t) =>
          t.id === id ? { ...t, [field]: value } : t
        ),
      },
    }));
  };

  return (
    <DataContext.Provider value={{ data, setPartner, setBybit, setMobile, updateBybitTransaction, updateMobileTransaction }}>
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  return useContext(DataContext);
}
