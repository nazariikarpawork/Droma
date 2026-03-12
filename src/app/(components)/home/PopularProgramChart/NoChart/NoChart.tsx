import { List } from "@/app/(svg)/AllSvg";
import React from "react";
import styles from "./NoChart.module.scss";
interface Text {
  text: string;
}

const NoChart: React.FC<Text> = ({ text }) => {
  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <List/>
      </div>

      <p className={styles.noClientText}>{text}</p>
    </div>
  );
};

export default NoChart;
