// TrainingInNumbers.tsx
import React from 'react'
import styles from './TrainingInNumbers.module.scss'
import { Title } from '@/app/(components)'

function TrainingInNumbers() {
  return (
    <>
    <Title text='Training in numbers'/>

      <div className={styles.trainingStats}>
        <div className={styles.statsBlock}>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>4</div>
            <div className={styles.statsLabel}>Months of training in Droma Fitness</div>
          </div>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>122</div>
            <div className={styles.statsLabel}>Completed workouts</div>
          </div>
          <div className={styles.statsItem}>
            <div className={styles.statsNumber}>6:18</div>
            <div className={styles.statsLabel}>Average Pace (min/mi)</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TrainingInNumbers
