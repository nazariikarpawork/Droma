import React from "react";
import styles from "./TrainingInNumbers.module.scss";
import { Title } from "@/app/(components)";

interface TrainingInNumbersProps {
  monthOfTraining: number | string;
  completedWorkouts: number | string;
  averagePace: string | undefined;
}

function TrainingInNumbers({
  monthOfTraining,
  completedWorkouts,
  averagePace,
}: TrainingInNumbersProps) {
  return (
    <>
      <Title text="Training in numbers" />
      
      <div className={styles.trainingStats}>
        <div className={styles.statsBlock}>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>{monthOfTraining}</div>
            <div className={styles.statsLabel}>
              Months of training in Droma Fitness
            </div>
          </div>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>{completedWorkouts}</div>
            <div className={styles.statsLabel}>Completed<br/> workouts</div>
          </div>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>
              {averagePace === undefined ? "-" : averagePace}
            </div>

            <div className={styles.statsLabel}>Average Pace <br/> (min/mi)</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrainingInNumbers;
