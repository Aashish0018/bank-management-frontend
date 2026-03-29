export type TransactionKind = "income" | "expense";

export type Transaction = {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  icon: "briefcase" | "cart" | "bolt" | "card" | "coffee" | "custom";
  /** ISO timestamp from API (`created_at`) for aggregations. */
  createdAt: string;
};
