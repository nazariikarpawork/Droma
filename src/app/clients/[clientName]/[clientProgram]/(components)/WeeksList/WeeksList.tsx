"use client";
import React, { useEffect, useState } from "react";
import styles from "./WeeksList.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

function WeeksList({weeksData}) {
  const url = usePathname();

  return (
    <div className={styles.weekContainer}>
      {weeksData &&
        weeksData.weeksSummaryArray.map((week, index) => (
          <div className={styles.weekBox} key={index}>
            <div className={styles.weekNumber}>
              <span className={styles.number}>{week.week_number} </span>
              <span className={styles.ordinalIndicators}>
                {index === 0
                  ? "st"
                  : index === 1
                  ? "nd"
                  : index === 2
                  ? "rd"
                  : "th"}
              </span>
            </div>
            <div className={styles.weekTitle}>Week of training</div>
            <div className={styles.weekStatus}>
              {week.completed ? (
                <p className={styles.completed}>Completed</p>
              ) : (
                <p className={styles.missed}>Missed</p>
              )}
            </div>
            <Link href={`${url}/${week.week_number}`}>
              <div
                className={`${styles.resultsButton} ${
                  week.completed ? styles.doneWeek : styles.missedWeek
                }`}
              >
                View Results
              </div>
            </Link>
          </div>
        ))}
    </div>
  );
}

export default WeeksList;

// "use client";
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import styles from "./WeeksList.module.scss";
// import { getAllProgramWeeks } from "@/redux/clientInfo/clientInfo.slice";
// import { PageContentLoader } from "@/app/(components)";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// function WeeksList() {
//   const dispatch = useDispatch();
//   const weeksData = useSelector((state) => state.clientInfo.programWeeks);
//   const currentUserId = useSelector(
//     (state) => state.clientInfo.clientData.user._id
//   ); // Додано: selector для поточного userId в Redux
//   const isLoading = useSelector((state) => state.clientInfo.isLoading);
//   const isError = useSelector((state) => state.clientInfo.isError);
//   const errorMessage = useSelector((state) => state.clientInfo.errorMessage);
//   const url = usePathname();
//   console.log(currentUserId, "currentUserId");
//   console.log();
//   useEffect(() => {
//     const pathParts = url.split("/");
//     const extractedUserId = pathParts[pathParts.length - 2];

//     console.log(extractedUserId, "extractedUserId");
//     if (extractedUserId !== currentUserId) {
//       dispatch(getAllProgramWeeks(extractedUserId));
//     }
//   }, [dispatch, url, currentUserId]); // Додано currentUserId до залежностей

//   if (isLoading) {
//     return <PageContentLoader />;
//   }
//   if (isError) return <p>Error: {errorMessage}</p>;

//   return (
//     <div className={styles.weekContainer}>
//       {weeksData &&
//         weeksData.map((week, index) => (
//           <div className={styles.weekBox} key={index}>
//             <div className={styles.weekNumber}>
//               <span className={styles.number}>{week.week_number} </span>
//               <span className={styles.ordinalIndicators}>
//                 {index === 0
//                   ? "st"
//                   : index === 1
//                   ? "nd"
//                   : index === 2
//                   ? "rd"
//                   : "th"}
//               </span>
//             </div>
//             <div className={styles.weekTitle}>Week of training</div>
//             <div className={styles.weekStatus}>
//               {week.completed ? (
//                 <p className={styles.completed}>Completed</p>
//               ) : (
//                 <p className={styles.missed}>Missed</p>
//               )}
//             </div>
//             <Link href={`${url}/${week.week_number}`}>
//               <div
//                 className={`${styles.resultsButton} ${
//                   week.completed ? styles.doneWeek : styles.missedWeek
//                 }`}
//               >
//                 View Results
//               </div>
//             </Link>
//           </div>
//         ))}
//     </div>
//   );
// }

// export default WeeksList;
