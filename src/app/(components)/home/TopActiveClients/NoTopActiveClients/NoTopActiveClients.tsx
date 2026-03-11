import { Client } from "@/app/(svg)/AllSvg";
import React from "react";
import styles from "./NoTopActiveClients.module.scss";

interface Text {
  text: string;
}

const NoTopActive: React.FC<Text> = ({ text }) => {
  return (
    <div className={styles.no}>
      <div className={styles.noTopUsers}>
        <div className={styles.imageBox}>
          <Client />
        </div>
        <p className={styles.noClientText}>{text}</p>
      </div>
    </div>
  );
};

export default NoTopActive;
