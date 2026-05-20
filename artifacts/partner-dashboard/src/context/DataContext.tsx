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

interface BitunixData {
  dateFrom: string;
  dateTo: string;
  registered: string;
  myCommission: string;
  commission: string;
  firstDeposit: string;
  beginnerTrader: string;
  totalIncome: string;
}

interface WeexData {
  dateFrom: string;
  dateTo: string;
  futuresVolume: string;
  futuresCommission: string;
  referrals: string;
  depositors: string;
  traders: string;
  subPartners: string;
}

interface BingxData {
  weeklyReport: string;
  commission: string;
  commissionChange: string;
  tradeVolume: string;
  tradeVolumeChange: string;
  traders: string;
  tradersChange: string;
}

interface MexcData {
  commissionLevel: string;
  pendingWithdrawal: string;
  totalCommissions: string;
  dailyChangeCommissions: string;
  referrals: string;
  dailyChangeReferrals: string;
  tradingUsers: string;
  dailyChangeTradingUsers: string;
  commissionsValue: string;
  totalCommissionsHistory: number[];
  referralsHistory: number[];
  tradingUsersHistory: number[];
}

interface AppData {
  partner: PartnerData;
  bybit: BybitData;
  mobile: MobileData;
  mexc: MexcData;
  bitunix: BitunixData;
  weex: WeexData;
  bingx: BingxData;
}

interface DataContextType {
  data: AppData;
  setPartner: (key: keyof PartnerData, value: string) => void;
  setBybit: (key: keyof BybitData, value: string | Transaction[]) => void;
  setMobile: (key: keyof MobileData, value: string | Transaction[]) => void;
  setMexc: (key: keyof MexcData, value: string) => void;
  setBitunix: (key: keyof BitunixData, value: string) => void;
  setWeex: (key: keyof WeexData, value: string) => void;
  setBingx: (key: keyof BingxData, value: string) => void;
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
  mexc: {
    commissionLevel: "50%",
    pendingWithdrawal: "0",
    totalCommissions: "0,000000",
    dailyChangeCommissions: "+0",
    referrals: "0",
    dailyChangeReferrals: "+0",
    tradingUsers: "0",
    dailyChangeTradingUsers: "+0",
    commissionsValue: "0",
    totalCommissionsHistory: [0],
    referralsHistory: [0],
    tradingUsersHistory: [0],
  },
  bitunix: {
    dateFrom: "2026-02-25",
    dateTo: "2026-03-26",
    registered: "29",
    myCommission: "164",
    commission: "278",
    firstDeposit: "25",
    beginnerTrader: "25",
    totalIncome: "1,711,307.78",
  },
  weex: {
    dateFrom: "2025-06-01",
    dateTo: "2025-07-31",
    futuresVolume: "41180271.06",
    futuresCommission: "9013.37",
    referrals: "34",
    depositors: "18",
    traders: "17",
    subPartners: "22",
  },
  bingx: {
    weeklyReport: "(11/24 ~ 11/30)",
    commission: "972.34",
    commissionChange: "+25.29%",
    tradeVolume: "9,898,972.73",
    tradeVolumeChange: "+9.14%",
    traders: "53",
    tradersChange: "-7.01%",
  },
};

const DataContext = createContext<DataContextType>({
  data: defaultData,
  setPartner: () => {},
  setBybit: () => {},
  setMobile: () => {},
  setMexc: () => {},
  setBitunix: () => {},
  setWeex: () => {},
  setBingx: () => {},
  updateBybitTransaction: () => {},
  updateMobileTransaction: () => {},
});

const DATA_KEY = "app_data";

function loadData(): AppData {
  try {
    const saved = localStorage.getItem(DATA_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as AppData;
      return {
        partner: { ...defaultData.partner, ...parsed.partner },
        bybit: { ...defaultData.bybit, ...parsed.bybit },
        mobile: { ...defaultData.mobile, ...parsed.mobile },
        mexc: { ...defaultData.mexc, ...parsed.mexc },
        bitunix: { ...defaultData.bitunix, ...(parsed.bitunix ?? {}) },
        weex: { ...defaultData.weex, ...(parsed.weex ?? {}) },
        bingx: { ...defaultData.bingx, ...(parsed.bingx ?? {}) },
      };
    }
  } catch {}
  return defaultData;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(loadData);

  const persist = (next: AppData) => {
    localStorage.setItem(DATA_KEY, JSON.stringify(next));
    return next;
  };

  const setPartner = (key: keyof PartnerData, value: string) => {
    setData((prev) => {
      const next = { ...prev, partner: { ...prev.partner, [key]: value } };
      persist(next);
      return next;
    });
  };

  const setBybit = (key: keyof BybitData, value: string | Transaction[]) => {
    setData((prev) => {
      const next = { ...prev, bybit: { ...prev.bybit, [key]: value } };
      persist(next);
      return next;
    });
  };

  const setMobile = (key: keyof MobileData, value: string | Transaction[]) => {
    setData((prev) => {
      const next = { ...prev, mobile: { ...prev.mobile, [key]: value } };
      persist(next);
      return next;
    });
  };

  const HISTORY_MAX = 20;
  const HISTORY_KEYS: Partial<Record<keyof MexcData, keyof MexcData>> = {
    totalCommissions: "totalCommissionsHistory",
    referrals: "referralsHistory",
    tradingUsers: "tradingUsersHistory",
  };

  const setMexc = (key: keyof MexcData, value: string) => {
    setData((prev) => {
      const histKey = HISTORY_KEYS[key] as keyof MexcData | undefined;
      let mexc = { ...prev.mexc, [key]: value };
      if (histKey) {
        const num = parseFloat(value.replace(/[, ]/g, "").replace(",", ".")) || 0;
        const prev_hist = (prev.mexc[histKey] as number[]) ?? [];
        const next_hist = [...prev_hist, num].slice(-HISTORY_MAX);
        mexc = { ...mexc, [histKey]: next_hist };
      }
      const next = { ...prev, mexc };
      persist(next);
      return next;
    });
  };

  const setBitunix = (key: keyof BitunixData, value: string) => {
    setData((prev) => {
      const next = { ...prev, bitunix: { ...prev.bitunix, [key]: value } };
      persist(next);
      return next;
    });
  };

  const setWeex = (key: keyof WeexData, value: string) => {
    setData((prev) => {
      const next = { ...prev, weex: { ...prev.weex, [key]: value } };
      persist(next);
      return next;
    });
  };

  const setBingx = (key: keyof BingxData, value: string) => {
    setData((prev) => {
      const next = { ...prev, bingx: { ...prev.bingx, [key]: value } };
      persist(next);
      return next;
    });
  };

  const updateBybitTransaction = (id: number, field: keyof Transaction, value: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        bybit: {
          ...prev.bybit,
          transactions: prev.bybit.transactions.map((t) =>
            t.id === id ? { ...t, [field]: value } : t
          ),
        },
      };
      persist(next);
      return next;
    });
  };

  const updateMobileTransaction = (id: number, field: keyof Transaction, value: string) => {
    setData((prev) => {
      const next = {
        ...prev,
        mobile: {
          ...prev.mobile,
          transactions: prev.mobile.transactions.map((t) =>
            t.id === id ? { ...t, [field]: value } : t
          ),
        },
      };
      persist(next);
      return next;
    });
  };

  return (
    <DataContext.Provider value={{ data, setPartner, setBybit, setMobile, setMexc, setBitunix, setWeex, setBingx, updateBybitTransaction, updateMobileTransaction }}>
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  return useContext(DataContext);
}
