import { useState } from 'react';
import styles from './ProgramWeeks.module.scss'; // Ensure you have a corresponding SCSS module.

const ProgramWeeks = () => {
  const [weeks, setWeeks] = useState([1]); // Start with one week

  const addWeek = () => {
    setWeeks([...weeks, weeks.length + 1]); // Add a new week with the next number
  };

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Week</th>
            <th>Monday</th>
            <th>Tuesday</th>
            <th>Wednesday</th>
            <th>Thursday</th>
            <th>Friday</th>
            <th>Saturday</th>
            <th>Sunday</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map(weekNumber => (
            <tr key={weekNumber}>
              <td>{weekNumber}</td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
              <td><input placeholder="Write down the program for this day" /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className={styles.addButton} onClick={addWeek}>+ Add week</button>
    </div>
  );
};

export default ProgramWeeks;