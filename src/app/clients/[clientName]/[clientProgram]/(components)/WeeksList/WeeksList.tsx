import React from 'react';
import styles from './WeeksList.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function WeeksList({ weeksData }) {
  const url = usePathname();
  // const currentDate = new Date();
  const currentDate = new Date('2024-03-01'); 
  // const currentDate = new Date(); 
  console.log(currentDate, 'c')

  return (
    <div className={styles.weekContainer}>
      {weeksData &&
        weeksData.weeksSummaryArray.map((week, index) => {
          // convert dates from the week to Date objects
          const startDate = new Date(week.startDate.replace(/\//g, '.'));
          const endDate = new Date(week.endDate.replace(/\//g, '.'));

          let status;
          let dateRange;

          if (currentDate < startDate) {
            dateRange = `${startDate.toLocaleDateString().replace(/\//g, '.')} - ${endDate.toLocaleDateString().replace(/\//g, '.')}`;
          } else if (currentDate >= startDate && currentDate <= endDate) {
            status = <p className={styles.inProcess}>In process</p>;
          } else {
            status = <p className={styles.completed}>{week.status}</p>; 
          }

          return (
            <div className={styles.weekBox} key={index}>
              <div className={styles.weekNumber}>
                <span className={styles.number}>{week.week_number}</span>
                <span className={styles.ordinalIndicators}>
                  {index === 0
                    ? 'st'
                    : index === 1
                    ? 'nd'
                    : index === 2
                    ? 'rd'
                    : 'th'}
                </span>
              </div>
              <div className={styles.weekTitle}>Week of training</div>
              <div className={styles.dateRange}>{dateRange}</div>
              <div className={styles.weekStatus}>{status}</div>
              <Link href={`${url}/${week.week_number}`}>
                <div
                  className={`${styles.resultsButton} ${
                    week.status.toLowerCase() === 'completed'
                      ? styles.doneWeek
                      : styles.missedWeek
                  }`}
                >
                  View Results
                </div>
              </Link>
            </div>
          );
        })}
    </div>
  );
}

export default WeeksList;
