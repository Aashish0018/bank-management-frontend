import type { TransactionDto } from "../api/types";
import type { Transaction } from "../types";
import { iconForCategory } from "./categoryIcon";

export function formatApiDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function signedAmountFromDto(dto: TransactionDto): number {
  const n = Math.abs(dto.amount);
  return dto.type === "expense" ? -n : n;
}

export function transactionFromDto(dto: TransactionDto): Transaction {
  return {
    id: dto.id,
    name: dto.description,
    category: dto.category,
    amount: signedAmountFromDto(dto),
    date: formatApiDate(dto.created_at),
    icon: iconForCategory(dto.category),
    createdAt: dto.created_at,
  };
}
