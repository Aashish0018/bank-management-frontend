import type { ReactNode } from "react";
import type { Transaction } from "../types";
import styles from "./TransactionIcon.module.css";

const iconMap = {
  briefcase: (
    <path
      d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M4 9h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  cart: (
    <path
      d="M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  bolt: (
    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  ),
  card: (
    <path
      d="M4 8h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8zm0-2a2 2 0 012-2h12a2 2 0 012 2v2H4V6z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  coffee: (
    <path
      d="M6 8h8v6a4 4 0 01-4 4H6V8zm8 3h2a2 2 0 012 2v.5a2 2 0 01-2 2H14M6 2v4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  ),
  custom: (
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  ),
} satisfies Record<Transaction["icon"], ReactNode>;

const toneClass: Record<Transaction["icon"], string> = {
  briefcase: styles.tonePurple,
  cart: styles.toneOrange,
  bolt: styles.toneYellow,
  card: styles.toneTeal,
  coffee: styles.toneBrown,
  custom: styles.toneGray,
};

export function TransactionIcon({ icon }: { icon: Transaction["icon"] }) {
  return (
    <span className={`${styles.wrap} ${toneClass[icon]}`} aria-hidden>
      <svg width="22" height="22" viewBox="0 0 24 24">
        {iconMap[icon]}
      </svg>
    </span>
  );
}
