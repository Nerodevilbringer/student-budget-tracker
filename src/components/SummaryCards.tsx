import type { BudgetSummary } from "../types";

interface SummaryCardsProps {
  summary: BudgetSummary;
}

function formatCurrency(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="summary-cards">
      {/* Income Card */}
      <div className="summary-card income">
        <div className="label">Total Income</div>
        <div className="amount"> {formatCurrency(summary.totalIncome)} </div>
      </div>
      {/* Expense card */}
      <div className="summary-card expenses">
        <div className="label">Total Expenses</div>
        <div className="amount"> {formatCurrency(summary.totalExpenses)} </div>
      </div>
      {/* Balance card */}
      <div className={`summary-card balance ${summary.balance < 0 ? "negative" : ""}`}>
        <div className="label">Balance</div>
        <div className="amount">
          {summary.balance < 0 ? "-" : ""}
          {formatCurrency(Math.abs(summary.balance))}
        </div>
      </div>
    </div>
  );
}