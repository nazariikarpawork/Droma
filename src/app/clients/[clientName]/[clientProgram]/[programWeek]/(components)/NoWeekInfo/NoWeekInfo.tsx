import React from "react";
import { List } from "@/app/(svg)/AllSvg";
import styles from "./NoWeekInfo.module.scss";

function NoWeekInfo({ text = "No week information" }: { text?: string }) {
  return (
    <div className={styles.container}>
    <div className={styles.imageBox}>
      <List />
    </div>
    <p className={styles.noProgramText}>{text}</p>
  </div>
  )
}

export default NoWeekInfo