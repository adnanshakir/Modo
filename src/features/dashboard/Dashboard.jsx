import BalanceCard from "./components/BalanceCard";
import MoneyFlowCard from "./components/MoneyFlowCard";
import ExpenseSummary from "./components/ExpenseSummary";
import MoneyLeakInsight from "./components/MoneyLeakInsight";

export default function Dashboard() {
  return (
    <div className="space-y-10">
      {/* Context */}
      <header>
        <h2 className="text-2xl font-semibold">This month</h2>
        <p className="text-sm text-muted-foreground">
          Overview of your spending
        </p>
      </header>

      {/* State */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceCard />
        <MoneyFlowCard />
      </section>

      {/* Breakdown */}
      <section>
        <ExpenseSummary />
      </section>

      {/* Insight */}
      <section>
        <MoneyLeakInsight />
      </section>
    </div>
  );
}
