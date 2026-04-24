import React from "react";
import styles from "./DromaLogo.module.scss";

interface DromaLogoProps {
  size?: "sm" | "md" | "lg";
  /** Hide the wordmark and keep only the square mark. */
  markOnly?: boolean;
  className?: string;
}

/** Droma wordmark: a pink square "D" mark followed by Unbounded type. */
const DromaLogo: React.FC<DromaLogoProps> = ({ size = "md", markOnly, className }) => (
  <span
    className={`${styles.logo} ${styles[size]} ${className ?? ""}`}
    aria-label="Droma"
    role="img"
  >
    <span className={styles.mark} aria-hidden="true">
      D
    </span>
    {!markOnly && (
      <span className={styles.word} aria-hidden="true">
        Droma<span className={styles.dot}>.</span>
      </span>
    )}
  </span>
);

export default DromaLogo;
