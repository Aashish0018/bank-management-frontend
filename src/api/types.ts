export type ApiSuccess<T> = {
  status: "success";
  message: string;
  data: T;
};

export type ApiErrorEnvelope = {
  status: "error";
  message: string;
};

export type TransactionDto = {
  id: string;
  user_id: string;
  account_id: string;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  created_at: string;
};

export type AccountSummaryDto = {
  account_name: string;
  account_type: string;
  balance: number;
  account_number: string;
};

export type AccountDetailDto = {
  account_holder: string;
  account_number: string;
  ifsc_code: string;
  branch: string;
  account_type: string;
  status: string;
};

export type PostTransactionBody = {
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  account_id: string;
};
