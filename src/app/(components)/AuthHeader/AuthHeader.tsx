import React from "react";
import Link from "next/link";
import styles from "./AuthHeader.module.scss";
import Image from "next/image";
import Logo from "../../../../public/images/logo/TFLogo.png";

type AuthHeaderProps = {
  titleText: string;
  suptitleText: string;
};

const AuthHeader: React.FC<AuthHeaderProps> = ({ titleText, suptitleText }) => {
  return (
    <div className={styles.box}>
      <Image
        src={Logo}
        alt="Logo"
        width={120}
        height={120}
        className={styles.logo}
      />

      <p className={styles.title}>{titleText}</p>
      <p className={styles.suptitle}>{suptitleText}</p>
    </div>
  );
};

export default AuthHeader;
