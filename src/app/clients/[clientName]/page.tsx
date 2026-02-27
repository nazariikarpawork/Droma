"use client";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import styles from "./ClientPage.module.scss";
import ClientProfile from "./(components)/ClientProfile/ClientProfile";
import TrainingInNumbers from "./(components)/TrainingInNumbers/TrainingInNumbers";
import { fetchClientInfo } from "@/redux/clientInfo/clientInfo.slice";
import { usePathname } from "next/navigation";
import { BackNav } from "@/app/(components)";
import SelectedProgram from "./(components)/SelectedProgram/SelectedProgram";
import ProgressChartSection from "./(components)/ProgressChartSection/ProgressChartSection";

export default function ClientDetails() {
  const dispatch = useDispatch();
  const clientData = useSelector((state) => state.clientInfo.clientData);

  const pathname = usePathname();
  
  const userId = useMemo(() => {
    const pathSegments = pathname.split("/");
    if (pathSegments.length > 2) {
      const userIdSegment = pathSegments[2];
      return userIdSegment;
    }
    return "";
  }, [pathname]);

  useEffect(() => {
    if (!clientData && userId) {
      console.log("Fetching client info for userId:", userId);
      dispatch(fetchClientInfo(userId));
    }
  }, [clientData, userId, dispatch]);
  console.log(clientData, "clientData");

  if (!clientData) {
    return <div>Loading client information...</div>;
  }

  return (
    <>
      <BackNav
        backText={"My Clients"}
        backPath={"/clients"}
        currentText={clientData.user.profile.fullname}
      />
      <div className={styles.container}>
        <div className={styles.profileProgramBox}>
          <ClientProfile
            goal={clientData.user.programId.goal}
            pace={`${clientData.goalPace.value} ${clientData.goalPace.type}`}
            imageUrl={clientData.user.profile.avatar}
            name={clientData.user.profile.fullname}
            age={clientData.age}
          />
          <SelectedProgram
              programId={clientData.user.programId._id}
              programTitle={clientData.user.programId.title}
              programGoal={clientData.user.programId.goal}
              programCode={clientData.user.programId.code}
          />
        </div>
        <div className={styles.numberProgressBox}>
          <TrainingInNumbers />
          <ProgressChartSection/>
        </div>
      </div>
    </>
  );
}
