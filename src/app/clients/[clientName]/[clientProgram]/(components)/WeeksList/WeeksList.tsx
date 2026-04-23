import React from 'react';
import styles from './WeeksList.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import EmptyList from './(components)/EmptyList/EmptyList';
import type { ProgramWeeks } from '@/redux/clientInfo/clientInfo.slice';

interface WeeksListProps {
  weeksData: ProgramWeeks | null;
}

/**
 * "YYYY-MM-DD" as a local calendar day. new Date("2026-10-05") is UTC
 * midnight, which in the Americas is still the evening before, so every date
 * range showed a day early there.
 */
const parseLocalDay = (isoDate: string | null) => {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st, 22nd, 23rd. */
const ordinalSuffix = (n: number) => {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th';
};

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
          // Null for a week missing its first day; that used to throw here and
          // take the whole list down. Such a week falls back to its status.
          const startDate = parseLocalDay(week.startDate);
          const endDate = parseLocalDay(week.endDate);

          let status;
          let dateRange;

          if (startDate && endDate && currentDate < startDate) {
            dateRange = `${startDate.toLocaleDateString().replace(/\//g, '.')} - ${endDate.toLocaleDateString().replace(/\//g, '.')}`;
          } else if (startDate && endDate && currentDate >= startDate && currentDate <= endDate) {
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
                {/* From the week number, not the list position. */}
                <span className={styles.ordinalIndicators}>
                  {ordinalSuffix(week.week_number)}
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
