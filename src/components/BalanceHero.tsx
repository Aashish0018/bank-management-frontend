import { IconEye, IconEyeOff } from "./Icons";
import { formatCurrency, formatMaskedBalance } from "../lib/format";
import styles from "./BalanceHero.module.css";

type Props = {
  totalBalance: number;
  incomeMonth: number;
  expensesMonth: number;
  hidden: boolean;
  onToggleHidden: () => void;
};

export function BalanceHero({ totalBalance, incomeMonth, expensesMonth, hidden, onToggleHidden }: Props) {
  return (
    <div className={styles.card}>
      <button type="button" className={styles.eyeBtn} onClick={onToggleHidden} aria-label={hidden ? "Show balance" : "Hide balance"}>
        {hidden ? <IconEyeOff /> : <IconEye />}
      </button>
      <p className={styles.label}>Total balance</p>
      <p className={styles.amount}>{hidden ? formatMaskedBalance() : formatCurrency(totalBalance)}</p>
      <div className={styles.footer}>
        <div>
          <p className={styles.statLabel}>Income</p>
          <p className={`${styles.statValue} ${styles.income}`}>
            {hidden ? "••••" : formatCurrency(incomeMonth, { signed: true })}
          </p>
        </div>
        <div>
          <p className={styles.statLabel}>Expenses</p>
          <p className={`${styles.statValue} ${styles.expense}`}>
            {hidden ? "••••" : formatCurrency(-Math.abs(expensesMonth), { signed: true })}
          </p>
        </div>
      </div>
    </div>
  );
}
