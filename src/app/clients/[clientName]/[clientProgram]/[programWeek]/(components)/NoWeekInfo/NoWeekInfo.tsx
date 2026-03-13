import React from "react";
import { List } from "@/app/(svg)/AllSvg";
import styles from "./NoWeekInfo.module.scss";

function NoWeekInfo() {
  return (
    <div className={styles.container}>
    <div className={styles.imageBox}>
      <List />
    </div>
    <p className={styles.noProgramText}>No week information</p>
  </div>
  )
}

export default NoWeekInfo