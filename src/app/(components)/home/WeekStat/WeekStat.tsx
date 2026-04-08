import React from "react";
import styles from "./WeekStat.module.scss";
import { Title } from "../../../(components)/index";
import { ThisWeekStatResponse } from "@/redux/client/client.slice";

interface WeekStatProps {
  /** [] until the request lands. */
  thisWeekStat: ThisWeekStatResponse | [];
}

const WeekStat: React.FC<WeekStatProps> = React.memo(({ thisWeekStat }) => {
  const isValidStat =
    thisWeekStat &&
    typeof thisWeekStat === "object" &&
    !Array.isArray(thisWeekStat);

  return (
    <div className={styles.weekbox}>
      <Title text="This week" />
      <div className={styles.summaryStats}>
        <>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>
              {isValidStat ? thisWeekStat.workoutsCount : "-"}
            </span>
            <span className={styles.statName}>workouts</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>
              {isValidStat ? thisWeekStat.usersCount : "-"}
            </span>
            <span className={styles.statName}>new clients</span>
          </div>
        </>
      </div>
    </div>
  );
});

export default WeekStat;
