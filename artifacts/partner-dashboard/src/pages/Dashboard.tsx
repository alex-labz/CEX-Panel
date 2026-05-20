import Header from "../components/Header";
import StatsSection from "../components/StatsSection";
import AdditionalIncome from "../components/AdditionalIncome";
import FloatingButton from "../components/FloatingButton";

export default function Dashboard() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <Header />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px 40px" }}>
        <StatsSection />
        <AdditionalIncome />
      </main>
      <FloatingButton />
    </div>
  );
}
