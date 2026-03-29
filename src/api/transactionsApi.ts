import type { PostTransactionBody, TransactionDto } from "./types";
import { apiGet, apiPost } from "./http";

export type ListTransactionsParams = {
  select?: string;
  order?: string;
  limit?: number;
};

const DEFAULT_ORDER = "created_at.desc";

export async function listTransactions(params?: ListTransactionsParams): Promise<TransactionDto[]> {
  const limit = params?.limit ?? 100;
  const capped = Math.min(Math.max(1, limit), 500);
  const raw = await apiGet<TransactionDto[] | null>("/transactions", {
    select: params?.select ?? "*",
    order: params?.order ?? DEFAULT_ORDER,
    limit: String(capped),
  });
  return Array.isArray(raw) ? raw : [];
}

export async function createTransaction(body: PostTransactionBody): Promise<TransactionDto> {
  return apiPost<TransactionDto, PostTransactionBody>("/transactions", body);
}
