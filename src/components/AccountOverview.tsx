import type { AccountSummaryDto } from "../api/types";
import { IconBank, IconWallet } from "./Icons";
import { formatCurrency } from "../lib/format";
import styles from "./AccountOverview.module.css";

function isSavingsAccount(accountType: string, accountName: string): boolean {
  const blob = `${accountType} ${accountName}`.toLowerCase();
  return blob.includes("saving");
}

type Props = {
  accounts: AccountSummaryDto[];
  loading?: boolean;
};

export function AccountOverview({ accounts, loading }: Props) {
  if (loading) {
    return (
      <div className={styles.grid}>
        <p className={styles.loading}>Loading accounts…</p>
      </div>
    );
  }

  if (accounts.length === 0) {
    return (
      <div className={styles.grid}>
        <p className={styles.empty}>No accounts to display.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {accounts.map((acc) => {
        const savings = isSavingsAccount(acc.account_type, acc.account_name);
        const iconClass = savings ? styles.iconGreen : styles.iconBlue;
        const Icon = savings ? IconWallet : IconBank;
        return (
          <article key={`${acc.account_number}-${acc.account_name}`} className={styles.card}>
            <div className={styles.top}>
              <div className={`${styles.iconBox} ${iconClass}`}>
                <Icon />
              </div>
              <div className={styles.meta}>
                <h3 className={styles.name}>{acc.account_name}</h3>
                <p className={styles.masked}>{acc.account_number}</p>
              </div>
            </div>
            <p className={styles.balance}>{formatCurrency(acc.balance)}</p>
          </article>
        );
      })}
    </div>
  );
}
