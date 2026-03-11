import { Client } from "@/app/(svg)/AllSvg";
import React from "react";
import styles from "./NoNewClients.module.scss";
interface Text {
  text: string;
}

const NoNewClients: React.FC<Text> = ({ text }) => {
  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <Client />
      </div>

      <p className={styles.noClientText}>{text}</p>
    </div>
  );
};

export default NoNewClients;
