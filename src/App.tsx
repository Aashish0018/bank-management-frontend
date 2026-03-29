import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiRequestError } from "./api/http";
import { fetchAccountDetail, listAccounts } from "./api/accountsApi";
import { createTransaction, listTransactions } from "./api/transactionsApi";
import type { AccountDetailDto, AccountSummaryDto, PostTransactionBody } from "./api/types";
import type { Transaction } from "./types";
import {
  ACCOUNT_DETAIL_ID,
  TRANSACTION_ACCOUNT_OPTIONS,
  TRANSACTIONS_FETCH_LIMIT,
} from "./config/env";
import { transactionFromDto } from "./lib/mapTransaction";
import { monthlyIncomeExpense } from "./lib/monthlyStats";
import { Navbar } from "./components/Navbar";
import { BalanceHero } from "./components/BalanceHero";
import { AccountOverview } from "./components/AccountOverview";
import { RecentTransactions } from "./components/RecentTransactions";
import { AccountDetailsPanel } from "./components/AccountDetailsPanel";
import { AddTransactionModal } from "./components/AddTransactionModal";
import styles from "./App.module.css";

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<AccountSummaryDto[]>([]);
  const [accountDetail, setAccountDetail] = useState<AccountDetailDto | null>(null);

  const [bootstrapLoading, setBootstrapLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [detailError, setDetailError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const refreshTransactionsAndAccounts = useCallback(async () => {
    const [accRows, txRows] = await Promise.all([
      listAccounts(),
      listTransactions({
        select: "*",
        order: "created_at.desc",
        limit: TRANSACTIONS_FETCH_LIMIT,
      }),
    ]);
    setAccounts(accRows);
    setTransactions(txRows.map(transactionFromDto));
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      setLoadError(null);
      setDetailError(null);
      setBootstrapLoading(true);
      try {
        await refreshTransactionsAndAccounts();
        if (cancelled) return;

        if (!ACCOUNT_DETAIL_ID) {
          if (!cancelled) {
            setAccountDetail(null);
            setDetailError(
              "Set VITE_ACCOUNT_DETAIL_ID in .env to a valid account UUID (same id your API uses for GET /accounts?id=eq.<uuid>).",
            );
          }
        } else {
          try {
            const detail = await fetchAccountDetail(ACCOUNT_DETAIL_ID);
            if (!cancelled) setAccountDetail(detail);
          } catch (e) {
            if (!cancelled) {
              setAccountDetail(null);
              setDetailError(e instanceof ApiRequestError ? e.message : "Failed to load account details");
            }
          }
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError(e instanceof ApiRequestError ? e.message : "Failed to load dashboard data");
        }
      } finally {
        if (!cancelled) setBootstrapLoading(false);
      }
    }

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [refreshTransactionsAndAccounts]);

  const totalBalance = useMemo(() => accounts.reduce((s, a) => s + a.balance, 0), [accounts]);

  const { income: incomeMonth, expenses: expenseMonth } = useMemo(
    () => monthlyIncomeExpense(transactions),
    [transactions],
  );

  const userDisplayName = useMemo(() => {
    const fromApi = accountDetail?.account_holder?.trim();
    if (fromApi) return fromApi;
    if (bootstrapLoading && ACCOUNT_DETAIL_ID) return "Loading…";
    return "—";
  }, [accountDetail, bootstrapLoading]);

  async function handleCreate(body: PostTransactionBody) {
    setSubmitError(null);
    if (!body.account_id?.trim()) {
      setSubmitError("Choose an account or configure account UUIDs in .env.");
      throw new Error("Missing transaction account id");
    }
    setSubmitting(true);
    try {
      await createTransaction(body);
      await refreshTransactionsAndAccounts();
    } catch (e) {
      const msg = e instanceof ApiRequestError ? e.message : "Failed to save transaction";
      setSubmitError(msg);
      throw e;
    } finally {
      setSubmitting(false);
    }
  }

  function openModal() {
    setSubmitError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setSubmitError(null);
    setModalOpen(false);
  }

  const showDevProxyHint = import.meta.env.DEV && !import.meta.env.VITE_API_BASE_URL;

  return (
    <div className={styles.page}>
      {loadError ? (
        <div className={styles.statusBanner} role="alert">
          {loadError}
        </div>
      ) : null}
      {showDevProxyHint ? (
        <p className={styles.hint}>
          API calls use relative <code>/transactions</code> and <code>/accounts</code> (Vite proxy →{" "}
          {import.meta.env.VITE_DEV_PROXY_TARGET || "http://127.0.0.1:3000"}). Set{" "}
          <code>VITE_API_BASE_URL</code> to call a server directly.
        </p>
      ) : null}
      <Navbar />
      <main className={styles.main}>
        <p className={styles.greet}>Welcome back,</p>
        <h1 className={styles.userName}>{userDisplayName}</h1>

        <div className={styles.hero}>
          <BalanceHero
            totalBalance={totalBalance}
            incomeMonth={incomeMonth}
            expensesMonth={expenseMonth}
            hidden={hideBalance}
            onToggleHidden={() => setHideBalance((h) => !h)}
          />
        </div>

        <div className={styles.accounts}>
          <AccountOverview accounts={accounts} loading={bootstrapLoading} />
        </div>

        <div className={styles.bottom}>
          <RecentTransactions
            transactions={transactions}
            onNewTransaction={openModal}
            loading={bootstrapLoading}
          />
          <AccountDetailsPanel detail={accountDetail} loading={bootstrapLoading} error={detailError} />
        </div>
      </main>

      <AddTransactionModal
        open={modalOpen}
        accountOptions={TRANSACTION_ACCOUNT_OPTIONS}
        submitting={submitting}
        submitError={submitError}
        onClose={closeModal}
        onCreate={handleCreate}
      />
    </div>
  );
}
