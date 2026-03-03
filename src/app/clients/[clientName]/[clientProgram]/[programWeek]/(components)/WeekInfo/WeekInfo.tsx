import React from "react";
import styles from "./WeekInfo.module.scss";

interface WeekDay {
  week_day: string;
  description: string;
  activities: string[];
  status: "missed" | "completed";
  trainingData: {
    distance: string;
    pace: string;
    intensity: string;
  };
}

interface WeekInfoProps {
  weekData: {
    currentWeek: {
      days: WeekDay[];
    };
  };
}

const WeekInfo: React.FC<WeekInfoProps> = ({ weekData }) => {
  console.log(weekData, "weekInfo");
  return (
    <table className={styles.weekInfo}>
      <tbody>
        {weekData.currentWeek.days.map((day, index) => (
          <tr>
          <td key={index} className={styles.day}>
            <div className={styles.dayName}>{day.week_day}</div>
            <div className={styles.dayContent}>
              <p className={styles.dayDescription}>
                {day.exercise_description}
              </p>
              <div className={styles.status}>
                {day.status === "completed" ? "Completed" : "Missed"}
              </div>
              <div className={styles.trainingData}>
                <p className={styles.dataHeader}>Training Data</p>
                <div>Distance: {day.trainingData.distance}</div>
                <div>Average pace: {day.trainingData.pace}</div>
                <div>Intensity: {day.trainingData.intensity}</div>
              </div>
            </div>
          </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WeekInfo;
