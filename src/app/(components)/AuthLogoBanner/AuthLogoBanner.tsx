import React from "react";
import styles from "./AuthLogoBanner.module.scss";
import Image from "next/image";
import Logo from "../../../../public/images/logo/TFLogo.png";

const AuthLogoBanner: React.FC = () => {
  return (
    <div className={styles.loginSideLogo}>
      <Image priority src={Logo} alt="Logo" />
    </div>
  );
};

export default AuthLogoBanner;
