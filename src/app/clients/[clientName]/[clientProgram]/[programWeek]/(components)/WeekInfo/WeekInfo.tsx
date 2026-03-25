import React, { ReactNode } from "react";
import styles from "./WeekInfo.module.scss";

interface WeekDay {
  exercise_description: ReactNode;
  week_day: string;
  sprintsRecommended: boolean;
  description: string;
  intensity_title: string;
  activities: string[];
  status: "missed" | "completed";
  trainingData: Array<{
    distance: string;
    completed: boolean;
    avgPace: string;
    intensity: string;
  }>;
}

interface WeekInfoProps {
  weekData: {
    currentWeek: {
      days: WeekDay[];
    };
  };
}

const getDayStatus = (day: WeekDay): WeekDayStatus | null => {
  const weekDayForNow = new Date().getDay();
  const currentDayIndex =
    allWeekDays.findIndex((it) => it === day.week_day) + 1;
  if (currentDayIndex === weekDayForNow) return "Today";
  if (currentDayIndex < weekDayForNow) {
    return day.trainingData?.[0]?.completed ? "Completed" : "Missed";
  }
  return null;
};
const allWeekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
type WeekDayStatus = "Today" | "Missed" | "Completed";

const WeekInfo: React.FC<WeekInfoProps> = ({ weekData }) => {
  const weekDaysStyle: Record<WeekDayStatus, string> = {
    Today: styles.statusToday,
    Missed: styles.statusMissed,
    Completed: styles.statusCompleted,
  };

  return (
    <table className={styles.weekInfo}>
      <tbody>
        <tr>
          {weekData.currentWeek.days.map((day, index) => (
            <td key={index}>
              <div className={styles.dayName}>{day.week_day}</div>
            </td>
          ))}
        </tr>
        <tr>
          {weekData.currentWeek.days.map((day, index) => {
            const { completed, distance, avgPace } = day.trainingData[0] ?? {};

            let currentStatus = getDayStatus(day);

            return (
              <td key={index} className={styles.day}>
                <div className={styles.dayNameAdaptive}>{day.week_day}</div>
                <div className={styles.dayContent}>
                  <p className={styles.dayDescription}>
                    {day.exercise_description}
                  </p>
                  {currentStatus && (
                    <div className={styles.sprintsIntensityBox}>
                      {day.sprintsRecommended && (
                        <ul>
                          {day.sprintsRecommended && (
                            <li>
                              <p>Sprints recommended</p>
                            </li>
                          )}
                        </ul>
                      )}
                      {day.intensity_title && (
                        <ul>
                          <li>
                            <p>Intensity: {day.intensity_title}</p>
                          </li>
                        </ul>
                      )}
                    </div>
                  )}

                  <div
                    className={`${styles.status} ${
                      currentStatus !== null &&
                      weekDaysStyle[currentStatus as keyof typeof weekDaysStyle]
                    }`}
                  >
                    {currentStatus}
                  </div>
                  {completed && currentStatus && (
                    <div className={styles.trainingData}>
                      <p className={styles.dataHeader}>Training Data</p>
                      <div>Distance: {distance}</div>
                      <div>Average pace: {avgPace}</div>
                      <div>Intensity: 60% - 70% of Max Heart Rate</div>
                    </div>
                  )}
                </div>
              </td>
            );
          })}
        </tr>
      </tbody>
    </table>
  );
};

export default WeekInfo;
