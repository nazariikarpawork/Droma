import React from "react";
import styles from "./AuthHeader.module.scss";
import DromaLogo from "../DromaLogo/DromaLogo";

type AuthHeaderProps = {
  titleText: string;
  suptitleText: string;
  /** Small label above the title, e.g. a step counter. */
  kicker?: string;
};

const AuthHeader: React.FC<AuthHeaderProps> = ({ titleText, suptitleText, kicker }) => {
  return (
    <div className={styles.box}>
      <div className={styles.logo}>
        <DromaLogo />
      </div>

      {kicker && <span className={styles.kicker}>{kicker}</span>}
      <p className={styles.title}>{titleText}</p>
      <p className={styles.suptitle}>{suptitleText}</p>
    </div>
  );
};

export default AuthHeader;
