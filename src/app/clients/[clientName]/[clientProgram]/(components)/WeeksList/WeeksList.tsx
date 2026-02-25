import React from 'react';
import styles from './WeeksList.module.scss';

function WeeksList() {
  // Створіть масив з даними для кожного тижня
  const weeksData = [
    { weekNumber: 1, weekStatus: 'Completed' },
    { weekNumber: 2, weekStatus: 'In Progress' },
    { weekNumber: 3, weekStatus: 'Not Started' },
    { weekNumber: 3, weekStatus: 'Not Started' },
    { weekNumber: 3, weekStatus: 'Not Started' },
    { weekNumber: 3, weekStatus: 'Not Started' },
    // Додайте дані для інших тижнів, якщо потрібно
  ];

  return (
    <>
    <div className={styles.weekContainer} >
      {weeksData.map((week, index) => (
        
          <div className={styles.weekBox} key={index}>
            <div className={styles.weekNumber}>{week.weekNumber} <sup>{index === 0 ? 'st' : index === 1 ? 'nd' : 'th'}</sup></div>
            <div className={styles.weekTitle}>Week of training</div>
            <div className={styles.weekStatus}>{week.weekStatus}</div>
            <button className={styles.resultsButton}>View Results</button>
          </div>

      ))}
              </div>
    </>
  );
}

export default WeeksList;
