import { useEffect, useId, useState, type FormEvent, type MouseEvent } from "react";
import type { PostTransactionBody } from "../api/types";
import type { AccountPickKind, TransactionAccountPickOption } from "../config/env";
import type { TransactionKind } from "../types";
import styles from "./AddTransactionModal.module.css";

const CATEGORIES = ["Other", "Shopping", "Bills", "Food", "Income", "Freelance"] as const;

function accountIdForKind(options: TransactionAccountPickOption[], kind: AccountPickKind): string {
  return options.find((o) => o.kind === kind)?.accountId ?? "";
}

type Props = {
  open: boolean;
  accountOptions: TransactionAccountPickOption[];
  submitting?: boolean;
  submitError?: string | null;
  onClose: () => void;
  onCreate: (body: PostTransactionBody) => Promise<void>;
};

export function AddTransactionModal({
  open,
  accountOptions,
  submitting = false,
  submitError = null,
  onClose,
  onCreate,
}: Props) {
  const titleId = useId();
  const selectAccountId = useId();
  const canSubmit = accountOptions.length > 0;

  const [kind, setKind] = useState<TransactionKind>("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>("Other");
  /** Default account when opening the modal: Current. */
  const [accountKind, setAccountKind] = useState<AccountPickKind>("current");

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setKind("expense");
      setDescription("");
      setAmount("");
      setCategory("Other");
      setAccountKind("current");
      return;
    }
    setAccountKind("current");
  }, [open, accountOptions]);

  if (!open) return null;

  const resolvedAccountId = accountIdForKind(accountOptions, accountKind);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const raw = parseFloat(amount);
    if (!description.trim() || Number.isNaN(raw) || raw <= 0) return;
    if (!resolvedAccountId.trim()) return;

    const body: PostTransactionBody = {
      description: description.trim(),
      amount: raw,
      category,
      type: kind,
      account_id: resolvedAccountId,
    };

    try {
      await onCreate(body);
      onClose();
    } catch {
      /* Parent sets submitError; keep modal open. */
    }
  }

  function onOverlayClick(ev: MouseEvent) {
    if (ev.target === ev.currentTarget) onClose();
  }

  return (
    <div className={styles.overlay} role="presentation" onClick={onOverlayClick}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            Add Transaction
          </h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form className={styles.form} onSubmit={(e) => void submit(e)}>
          {submitError ? (
            <p className={styles.formError} role="alert">
              {submitError}
            </p>
          ) : null}
          {!canSubmit ? (
            <p className={styles.formError} role="alert">
              Set <code>VITE_ACCOUNT_TYPE_SAVINGS_ID</code> /{" "}
              <code>VITE_ACCOUNT_TYPE_CURRENT_ID</code> and/or{" "}
              <code>VITE_ACCOUNT_DETAIL_ID</code> in <code>.env</code> so Savings and Current can resolve
              to UUIDs.
            </p>
          ) : null}
          <div className={styles.toggleRow}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${kind === "expense" ? styles.toggleActive : ""}`}
              onClick={() => setKind("expense")}
              disabled={submitting || !canSubmit}
            >
              Expense
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${kind === "income" ? styles.toggleActive : ""}`}
              onClick={() => setKind("income")}
              disabled={submitting || !canSubmit}
            >
              Income
            </button>
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor={selectAccountId}>
              Account
            </label>
            <select
              id={selectAccountId}
              className={styles.select}
              value={accountKind}
              onChange={(ev) => setAccountKind(ev.target.value as AccountPickKind)}
              disabled={submitting || !canSubmit}
            >
              {accountOptions.map((o) => (
                <option key={o.kind} value={o.kind}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="tx-desc">
              Description
            </label>
            <input
              id="tx-desc"
              className={styles.input}
              placeholder="e.g. Grocery shopping"
              value={description}
              onChange={(ev) => setDescription(ev.target.value)}
              autoComplete="off"
              disabled={submitting || !canSubmit}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="tx-amt">
              Amount ($)
            </label>
            <input
              id="tx-amt"
              className={styles.input}
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(ev) => setAmount(ev.target.value)}
              disabled={submitting || !canSubmit}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="tx-cat">
              Category
            </label>
            <select
              id="tx-cat"
              className={styles.select}
              value={category}
              onChange={(ev) => setCategory(ev.target.value)}
              disabled={submitting || !canSubmit}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className={styles.submit} disabled={submitting || !canSubmit}>
            {submitting ? "Saving…" : "Add Transaction"}
          </button>
        </form>
      </div>
    </div>
  );
}
