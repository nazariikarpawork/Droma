// "use client";
// import { BackNav, Title } from "@/app/(components)";
// import { usePathname } from "next/navigation";
// import React from "react";
// import styles from "./ClientProgram.module.scss";
// import WeeksList from "./(components)/WeeksList/WeeksList";
// import { useDispatch, useSelector } from "react-redux";

// function programWeek() {
//   const pathname = usePathname();
//   const dispatch = useDispatch();
//   const clientData = useSelector((state) => state.clientInfo.clientData);

//   return (
//     <div>
//       <div className={styles.programNav}>
//         <BackNav
//           backText={"My Clients"}
//           backPath={"/clients"}
//           middleText={clientData?.user?.profile?.fullname ?? "Loading..."}
//           currentText={"Weeks of the Program"}
//         />
//       </div>
//       <div className={styles.programTitle}>
//         <Title text="Weeks of the Program " />
//       </div>
//       <div>
//         <WeeksList />
//       </div>
//     </div>
//   );
// }

// export default ClientProgram;
