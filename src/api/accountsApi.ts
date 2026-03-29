import type { AccountDetailDto, AccountSummaryDto } from "./types";
import { ApiRequestError, apiGet } from "./http";

const LIST_SELECT = "account_name,account_type,balance,account_number";

const DETAIL_SELECT = "full_name,account_number,ifsc_code,branch,account_type,status";

export async function listAccounts(): Promise<AccountSummaryDto[]> {
  const raw = await apiGet<AccountSummaryDto[] | null>("/accounts", {
    select: LIST_SELECT,
  });
  return Array.isArray(raw) ? raw : [];
}

function normalizeDetailRow(data: AccountDetailDto | AccountDetailDto[] | null | undefined): AccountDetailDto {
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new ApiRequestError(404, "Account not found");
  return row;
}

export async function fetchAccountDetail(accountId: string): Promise<AccountDetailDto> {
  const data = await apiGet<AccountDetailDto | AccountDetailDto[]>("/accounts", {
    id: `eq.${accountId}`,
    select: DETAIL_SELECT,
  });
  return normalizeDetailRow(data);
}
