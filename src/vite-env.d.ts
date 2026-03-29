/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_ACCOUNT_DETAIL_ID?: string;
  readonly VITE_TRANSACTION_ACCOUNT_ID?: string;
  /** UUID for Savings — shown in New Transaction account dropdown. */
  readonly VITE_ACCOUNT_TYPE_SAVINGS_ID?: string;
  /** UUID for Current — shown in New Transaction account dropdown. */
  readonly VITE_ACCOUNT_TYPE_CURRENT_ID?: string;
  readonly VITE_ACCOUNT_TYPE_SAVINGS_LABEL?: string;
  readonly VITE_ACCOUNT_TYPE_CURRENT_LABEL?: string;
  readonly VITE_TRANSACTIONS_LIMIT?: string;
  /** Dev-only: where to proxy `/transactions` and `/accounts` when `VITE_API_BASE_URL` is unset. */
  readonly VITE_DEV_PROXY_TARGET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
