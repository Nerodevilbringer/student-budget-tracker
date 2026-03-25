import type { Transaction } from "../types";

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: number) => void;
}

const categoryEmojis: Record<string, string> = {
  Food: "🍔",
  Transport: "🚗",
  Entertainment: "🎮",
  Shopping: "🛍️",
  Bills: "💡",
  Income: "💰",
  Other: "📦",
};

const categoryClasses: Record<string, string> = {
  Food: "food",
  Transport: "transport",
  Entertainment: "entertainment",
  Shopping: "shopping",
  Bills: "bills",
  Income: "income",
  Other: "other",
};

function formatCurrency(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export default function TransactionItem({
  transaction,
  onDelete,
}: TransactionItemProps) {
  return (
    <div className="transaction-item">
      <div
        className={`category-icon ${categoryClasses[transaction.category]}`}
      >
        {categoryEmojis[transaction.category]}
      </div>

      <div className="transaction-details">
        <div className="transaction-description">
          {transaction.description}
        </div>

        <div className="transaction-meta">
          <span>{transaction.category}</span>
          <span>•</span>
          <span>{transaction.date}</span>
        </div>
      </div>

      <span className={`transaction-amount ${transaction.type}`}>
        {transaction.type === "expense" ? "-" : "+"}
        {formatCurrency(transaction.amount)}
      </span>

      <button
        className="delete-btn"
        onClick={() => onDelete(transaction.id)}
        title="Delete transaction"
      >
        ×
      </button>
    </div>
  );
}