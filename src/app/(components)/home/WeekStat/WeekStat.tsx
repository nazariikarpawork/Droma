import React from "react";
import styles from "./WeekStat.module.scss";
import { Title } from "../../../(components)/index";

const WeekStat: React.FC = () => {
  return (
    <div className={styles.weekbox}>
      <Title text="This week" />
      <div className={styles.summaryStats}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>47</span>
          <span className={styles.statName}>workouts</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>23</span>
          <span className={styles.statName}>clients</span>
        </div>
      </div>
    </div>
  );
};

export default WeekStat;
