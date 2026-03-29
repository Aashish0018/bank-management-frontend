import { useState } from "react";
import type { AccountDetailDto } from "../api/types";
import { IconCopy } from "./Icons";
import styles from "./AccountDetailsPanel.module.css";

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.row}>
      <p className={styles.label}>{label}</p>
      <div className={styles.valueRow}>
        <p className={`${styles.value} ${styles.mono}`}>{value}</p>
        <button type="button" className={styles.copyBtn} onClick={copy} aria-label={`Copy ${label}`}>
          <IconCopy />
        </button>
        {copied ? <span className={styles.copied}>Copied</span> : null}
      </div>
    </div>
  );
}

type Props = {
  detail: AccountDetailDto | null;
  loading?: boolean;
  error?: string | null;
};

export function AccountDetailsPanel({ detail, loading, error }: Props) {
  if (loading) {
    return (
      <section className={styles.card}>
        <h2 className={styles.title}>Account Details</h2>
        <p className={styles.muted}>Loading…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.card}>
        <h2 className={styles.title}>Account Details</h2>
        <p className={styles.error} role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (!detail) {
    return (
      <section className={styles.card}>
        <h2 className={styles.title}>Account Details</h2>
        <p className={styles.muted}>No account selected.</p>
      </section>
    );
  }

  const statusText = detail.status ?? "";
  const statusClass =
    statusText.toLowerCase() === "active" ? styles.badge : `${styles.badge} ${styles.badgeNeutral}`;

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Account Details</h2>
      <div className={styles.rows}>
        <div className={styles.row}>
          <p className={styles.label}>Account Holder</p>
          <p className={styles.value}>{detail.account_holder ?? "—"}</p>
        </div>
        <CopyField label="Account Number" value={detail.account_number ?? ""} />
        <CopyField label="IFSC Code" value={detail.ifsc_code ?? ""} />
        <div className={styles.row}>
          <p className={styles.label}>Branch</p>
          <p className={styles.value}>{detail.branch ?? "—"}</p>
        </div>
        <div className={styles.row}>
          <p className={styles.label}>Account Type</p>
          <p className={styles.value}>{detail.account_type ?? "—"}</p>
        </div>
        <div className={styles.row}>
          <p className={styles.label}>Status</p>
          <span className={statusClass}>{statusText || "—"}</span>
        </div>
      </div>
    </section>
  );
}
