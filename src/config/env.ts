
function trimEnv(value: string | undefined): string {
  return (value ?? "").trim();
}

/** Default user id from Vite env */
export const DEFAULT_USER_ID = trimEnv(import.meta.env.VITE_DEFAULT_USER_ID);

/** PostgREST filter value for `GET /accounts?id=eq.<uuid>`. Must be a real UUID from your API/seed data. */
export const ACCOUNT_DETAIL_ID = trimEnv(import.meta.env.VITE_ACCOUNT_DETAIL_ID);

export type AccountPickKind = "savings" | "current";

export type TransactionAccountPickOption = {
  kind: AccountPickKind;
  /** Label shown in the New Transaction account dropdown. */
  label: string;
  /** UUID sent as `account_id` on `POST /transactions`. */
  accountId: string;
};

/**
 * New Transaction modal always lists **Savings** and **Current** (two options).
 * Set `VITE_ACCOUNT_TYPE_SAVINGS_ID` and `VITE_ACCOUNT_TYPE_CURRENT_ID` for distinct UUIDs.
 * Any missing id falls back to `VITE_TRANSACTION_ACCOUNT_ID` or `VITE_ACCOUNT_DETAIL_ID`.
 */
export const TRANSACTION_ACCOUNT_OPTIONS: TransactionAccountPickOption[] = buildTransactionAccountOptions();

/** Default row cap for GET /transactions (server caps at 500). */
export const TRANSACTIONS_FETCH_LIMIT = Math.min(
  Number(import.meta.env.VITE_TRANSACTIONS_LIMIT) || 100,
  500,
);

function buildTransactionAccountOptions(): TransactionAccountPickOption[] {
  const savingsTypeId = trimEnv(import.meta.env.VITE_ACCOUNT_TYPE_SAVINGS_ID);
  const currentTypeId = trimEnv(import.meta.env.VITE_ACCOUNT_TYPE_CURRENT_ID);
  const explicit = trimEnv(import.meta.env.VITE_TRANSACTION_ACCOUNT_ID);
  const fallback = explicit || ACCOUNT_DETAIL_ID;

  const savingsLabel = trimEnv(import.meta.env.VITE_ACCOUNT_TYPE_SAVINGS_LABEL) || "Savings";
  const currentLabel = trimEnv(import.meta.env.VITE_ACCOUNT_TYPE_CURRENT_LABEL) || "Current";

  const savingsResolved = savingsTypeId || fallback || currentTypeId;
  const currentResolved = currentTypeId || fallback || savingsTypeId;

  if (!savingsResolved && !currentResolved) return [];

  return [
    { kind: "savings", label: savingsLabel, accountId: savingsResolved },
    { kind: "current", label: currentLabel, accountId: currentResolved },
  ];
}
