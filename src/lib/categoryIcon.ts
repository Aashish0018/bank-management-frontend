import type { Transaction } from "../types";

const categoryIcons: Record<string, Transaction["icon"]> = {
  Income: "briefcase",
  Shopping: "cart",
  Bills: "bolt",
  Food: "coffee",
  Freelance: "card",
  Other: "custom",
};

export function iconForCategory(category: string): Transaction["icon"] {
  return categoryIcons[category] ?? "custom";
}
