import React from "react";
import Link from "next/link";
import styles from "./AuthHeader.module.scss";
import Image from "next/image";
import Logo from '../../../../public/images/logo/TFLogo.png'

type AuthHeaderProps = {
  titleText: string;
  suptitleText: string;
};

const AuthHeader: React.FC<AuthHeaderProps> = ({
  titleText,
  suptitleText,
}) => {
  return (
    <>
      <Image className={styles.logo} src={Logo} alt="Logo" />
      <p className={styles.title}>{titleText}</p>
      <p className={styles.suptitle}>{suptitleText}</p>
    </>
  );
};

export default AuthHeader;
