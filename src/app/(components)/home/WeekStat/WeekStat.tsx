import React from "react";
import styles from "./WeekStat.module.scss";
import { Title } from "../../../(components)/index";

interface WeekStatProps {
  thisWeekStat: {
    workoutsCount: number;
    usersCount: number;
  };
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
        {isValidStat && (
          <>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                {thisWeekStat.workoutsCount}
              </span>
              <span className={styles.statName}>workouts</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                {thisWeekStat.usersCount}
              </span>
              <span className={styles.statName}>new clients</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
});

export default WeekStat;
