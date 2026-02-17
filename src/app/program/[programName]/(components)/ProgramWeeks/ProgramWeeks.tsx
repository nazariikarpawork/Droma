import { useState } from "react";
import styles from "./ProgramWeeks.module.scss"; // Ensure you have a corresponding SCSS module.

const ProgramWeeks = () => {
  const [weeks, setWeeks] = useState([
    { weekNumber: 1, days: Array(7).fill("") },
  ]);

  const addWeek = () => {
    setWeeks([
      ...weeks,
      { weekNumber: weeks.length + 1, days: Array(7).fill("") },
    ]);
  };

  const handleDayChange = (
    weekIndex: number,
    dayIndex: number,
    newValue: string
  ) => {
    const newWeeks = [...weeks];
    newWeeks[weekIndex].days[dayIndex] = newValue;
    setWeeks(newWeeks);
  };

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <>
     <div className={styles.program}>
      {weeks.map((week, weekIndex) => (
        <div key={`week-${weekIndex}`} className={styles.container}> 
          <div className={styles.weekBox}>
            <div className={styles.weekTitle}>Week</div>
            <div className={styles.weekNumber}>{week.weekNumber}</div>
          </div>
          {week.days.map((day, dayIndex) => (
            <div key={`day-${weekIndex}-${dayIndex}`} className={styles.weekDay}> 
              <div className={styles.weekDayTitle}>
                {daysOfWeek[dayIndex]}
              </div>
              <div className={styles.weekDayContent}>CONTENT</div>
            </div>
          ))}
        </div>
      ))}
    </div>
    <button className={styles.addButton} onClick={addWeek}>
      + Add week
    </button>

    </>
    // <>

    //   <div className={styles.container}>
    //     {weeks.map((week, weekIndex) => (
    //       <div key={weekIndex} className={styles.week}>
    //         <div className={styles.days}>
    //           <div className={styles.weekBox}>
    //             <div className={styles.weekHeader}>WEEK </div>
    //             <div>{week.weekNumber}</div>
    //           </div>
    //           {week.days.map((day, dayIndex) => (
    //             <div key={dayIndex} className={styles.day}>
    //               <div className={styles.dayHeader}>
    //                 <span>{daysOfWeek[dayIndex]}</span>
    //               </div>
    //               <input
    //                 placeholder={`Write down the program for ${daysOfWeek[dayIndex]}`}
    //                 value={day}
    //                 onChange={(e) =>
    //                   handleDayChange(weekIndex, dayIndex, e.target.value)
    //                 }
    //               />
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // <button className={styles.addButton} onClick={addWeek}>
    //   + Add week
    // </button>
    // </>
  );
};

export default ProgramWeeks;

{
  /* <table className={styles.table}>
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
      </table> */
}
