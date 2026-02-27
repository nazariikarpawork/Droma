import React from 'react';
import Link from 'next/link'; // Import Link
import styles from './WeeksList.module.scss';
import { usePathname } from 'next/navigation';

function WeeksList() {
  const url = usePathname()
  console.log(url, 'url')
  const weeksData = [
    { weekNumber: 1, weekStatus: 'Completed' },
    { weekNumber: 2, weekStatus: 'In Progress' },
    { weekNumber: 3, weekStatus: 'Not Started' },
    { weekNumber: 4, weekStatus: 'Not Started' },
    { weekNumber: 5, weekStatus: 'Not Started' },
    { weekNumber: 6, weekStatus: 'Not Started' },
  ];

  return (
    <>
      <div className={styles.weekContainer}>
        {weeksData.map((week, index) => (
          <div className={styles.weekBox} key={index}>
            <div className={styles.weekNumber}>{week.weekNumber} <sup>{index === 0 ? 'st' : index === 1 ? 'nd' : 'th'}</sup></div>
            <div className={styles.weekTitle}>Week of training</div>
            <div className={styles.weekStatus}>{week.weekStatus}</div>
            {/* Update the button to include Link */}
            <Link href={`${url}`} passHref>
              <button className={styles.resultsButton}>View Results</button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default WeeksList;




// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import styles from './WeeksList.module.scss';
// import { getAllProgramWeeks } from '@/redux/clientInfo/clientInfo.slice';

// function WeeksList() {
//   const dispatch = useDispatch();
//   // Adjust the state path according to your Redux store setup
//   const weeksData = useSelector(state => state.clientInfo.programWeeks);
//   const isLoading = useSelector(state => state.clientInfo.isLoading);
//   const isError = useSelector(state => state.clientInfo.isError);
//   const errorMessage = useSelector(state => state.clientInfo.errorMessage);

//   useEffect(() => {
//     dispatch(getAllProgramWeeks(userId));
//   }, [dispatch]);

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Error: {errorMessage}</p>;

//   return (
//     <div className={styles.weekContainer}>
//       {weeksData && weeksData.map((week, index) => (
//         <div className={styles.weekBox} key={index}>
//           <div className={styles.weekNumber}>{week.weekNumber} <sup>{index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'}</sup></div>
//           <div className={styles.weekTitle}>Week of training</div>
//           <div className={styles.weekStatus}>{week.weekStatus}</div>
//           <button className={styles.resultsButton}>View Results</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default WeeksList;
