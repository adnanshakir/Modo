import BalanceCard from "./components/BalanceCard";
import MoneyFlowCard from "./components/MoneyFlowCard";
import ExpenseSummary from "./components/ExpenseSummary";
import MoneyLeakInsight from "./components/MoneyLeakInsight";
import { useExpenses } from "@/features/expenses/useExpenses";

export default function Dashboard() {
  const { totalSpent, byCategory, biggestLeak } = useExpenses();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
      {/* Context */}
      <header className="space-y-1">
        <h2 className="text-3xl font-semibold tracking-tight">This month</h2>
        <p className="text-sm text-muted-foreground">
          Overview of your spending
        </p>
      </header>

      {/* State */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceCard />
        <MoneyFlowCard />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ExpenseSummary />
        <MoneyLeakInsight />
      </section>
    </div>
  );
}
