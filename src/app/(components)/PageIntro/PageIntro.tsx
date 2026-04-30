import React from "react";
import styles from "./PageIntro.module.scss";

interface PageIntroProps {
  /** Section number shown at the top right, e.g. "01". */
  num?: string;
  kicker: string;
  title: string;
  description?: string;
  /** Optional actions rendered on the right. */
  children?: React.ReactNode;
}

/** Page heading block: pink kicker, big Unbounded title, muted section number. */
const PageIntro: React.FC<PageIntroProps> = ({ num, kicker, title, description, children }) => (
  <section className={styles.intro}>
    <div className={styles.text}>
      <span className={styles.kicker}>{kicker}</span>
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
    </div>
    <div className={styles.side}>
      {num && <span className={styles.num}>{num}</span>}
      {children}
    </div>
  </section>
);

export default PageIntro;
