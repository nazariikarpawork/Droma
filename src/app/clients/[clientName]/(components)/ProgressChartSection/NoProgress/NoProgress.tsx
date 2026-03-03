import React from "react";
import styles from "./NoProgress.module.scss";
import { NoProgressIcon } from "../../../../../(svg)/AllSvg";

function NoProgress() {
  return (
    <div className={styles.container}>
      <NoProgressIcon />
      <p className={styles.text}>No data here</p>
    </div>
  );
}

export default NoProgress;
