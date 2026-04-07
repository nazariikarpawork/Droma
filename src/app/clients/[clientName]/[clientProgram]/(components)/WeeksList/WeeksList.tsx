import React from 'react';
import styles from './WeeksList.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EmptyList from './(components)/EmptyList/EmptyList';
import type { ProgramWeeks } from '@/redux/clientInfo/clientInfo.slice';

interface WeeksListProps {
  weeksData: ProgramWeeks | null;
}

function WeeksList({ weeksData }: WeeksListProps) {
  const url = usePathname();
  const currentDate = new Date(); 

  if (!weeksData || !weeksData.weeksSummaryArray || weeksData.weeksSummaryArray.length === 0) {
    return <EmptyList/>;
  }

  return (
    <div className={styles.weekContainer}>
      {weeksData &&
        weeksData.weeksSummaryArray.map((week, index) => {
          // Null for a week missing its Monday/Sunday, which throws here.
          const startDate = new Date(week.startDate!.replace(/\//g, '.'));
          const endDate = new Date(week.endDate!.replace(/\//g, '.'));

          let status;
          let dateRange;

          if (currentDate < startDate) {
            dateRange = `${startDate.toLocaleDateString().replace(/\//g, '.')} - ${endDate.toLocaleDateString().replace(/\//g, '.')}`;
          } else if (currentDate >= startDate && currentDate <= endDate) {
            status = <p className={styles.inProcess}>In process</p>;
          } else {
            status = week.status.toLowerCase() === 'completed'
            ? <p className={styles.completed}>Completed</p>
            : <p className={styles.missed}>Missed</p>;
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
