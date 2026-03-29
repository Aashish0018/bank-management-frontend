
import type { Transaction } from "../types";
import { formatCurrency } from "../lib/format";
import { TransactionIcon } from "./TransactionIcon";
import styles from "./RecentTransactions.module.css";
import { useState } from "react";

type Props = {
  transactions: Transaction[];
  onNewTransaction: () => void;
  loading?: boolean;
};

export function RecentTransactions({ transactions, onNewTransaction, loading }: Props) {
  const [showAll, setShowAll] = useState(false);
  const visibleTransactions = showAll ? transactions : transactions.slice(0, 3);

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recent Transactions</h2>
        <div className={styles.actions}>
          {transactions.length > 3 && !showAll && (
            <a
              className={styles.viewAll}
              href="#/"
              onClick={e => {
                e.preventDefault();
                setShowAll(true);
              }}
            >
              View All
            </a>
          )}
          {transactions.length > 3 && showAll && (
            <a
              className={styles.viewAll}
              href="#/"
              onClick={e => {
                e.preventDefault();
                setShowAll(false);
              }}
            >
              Show Less
            </a>
          )}
          <button type="button" className={styles.newBtn} onClick={onNewTransaction}>
            + New Transaction
          </button>
        </div>
      </div>
      {loading ? <p className={styles.empty}>Loading transactions…</p> : null}
      {!loading && transactions.length === 0 ? <p className={styles.empty}>No transactions yet.</p> : null}
      {!loading ? (
        <ul className={styles.list}>
          {visibleTransactions.map((tx) => (
            <li key={tx.id} className={styles.row}>
              <TransactionIcon icon={tx.icon} />
              <div className={styles.rowMain}>
                <p className={styles.rowTitle}>{tx.name}</p>
                <p className={styles.rowCat}>{tx.category}</p>
              </div>
              <div className={styles.rowRight}>
                <p className={`${styles.rowAmount} ${tx.amount >= 0 ? styles.positive : styles.negative}`}>
                  {formatCurrency(tx.amount, { signed: true })}
                </p>
                <p className={styles.rowDate}>{tx.date}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
