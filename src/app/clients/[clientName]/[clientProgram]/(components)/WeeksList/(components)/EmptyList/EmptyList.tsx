import React from "react";
import { List } from "@/app/(svg)/AllSvg";
import styles from "./EmptyList.module.scss";

function EmptyList() {
  return (
    <div className={styles.container}>
    <div className={styles.imageBox}>
      <List />
    </div>
    <p className={styles.noProgramText}>The program is currently empty</p>
  </div>
  )
}

export default EmptyList