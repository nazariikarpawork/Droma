"use client";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import styles from "./ClientPage.module.scss";
import ClientProfile from "./(components)/ClientProfile/ClientProfile";
import TrainingInNumbers from "./(components)/TrainingInNumbers/TrainingInNumbers";
import { fetchClientInfo } from "@/redux/clientInfo/clientInfo.slice";
import { usePathname } from "next/navigation";
import { BackNav, PageContentLoader } from "@/app/(components)";
import SelectedProgram from "./(components)/SelectedProgram/SelectedProgram";
import ProgressChartSection from "./(components)/ProgressChartSection/ProgressChartSection";
import NoProgram from "./(components)/NoProgram/NoProgram";

export default function ClientDetails() {
  const dispatch = useDispatch();
  const clientData = useSelector((state) => state.clientInfo.clientData);
  console.log(clientData, "clientData");
  const pathname = usePathname();

  const userId = useMemo(() => {
    const pathSegments = pathname.split("/");
    if (pathSegments.length > 2) {
      const userIdSegment = pathSegments[2];
      return userIdSegment;
    }
    return "";
  }, [pathname]);

  // const programDetails = useMemo(() => {
  //   if (clientData && clientData.user && clientData.user.programId) {
  //     return {
  //       programId: clientData.user.programId._id || null,
  //       programTitle: clientData.user.programId.title,
  //       programGoal: clientData.user.programId.goal,
  //       programCode: clientData.user.programId.code,
  //     };
  //   }
  //   return null;
  // }, [clientData]);

  useEffect(() => {
    if (!clientData && userId) {
      console.log("Fetching client info for userId:", userId);
      dispatch(fetchClientInfo(userId));
    }
  }, [clientData, userId, dispatch]);
  console.log(clientData, "clientData");

  if (!clientData) {
    return <PageContentLoader />;
  }

  const pace = () => {
    if (
      clientData &&
      clientData.Profile.goalPace &&
      clientData.Profile.goalPace.value != null &&
      clientData.Profile.goalPace.type != null
    ) {
      return `${clientData.Profile.goalPace.value} ${clientData.Profile.goalPace.type}`;
    }
    return "";
  };

  // console.log({clientData.TrainingInNumbers.completedWorkouts}, "sdd");
  return (
    <>
      <BackNav
        backText={"My Clients"}
        backPath={"/clients"}
        currentText={clientData.Profile.fullname}
      />
      <div className={styles.container}>
        <div className={styles.profileProgramBox}>
          <ClientProfile
            goal={clientData.Profile.goal}
            // programDetails ? programDetails.programGoal : "No goal Selected"
            // clientData.Profile.
            goalPace= {clientData.Profile.goalPace.pace && clientData.Profile.goalPace.units
              ? `${clientData.Profile.goalPace.pace} ${clientData.Profile.goalPace.units}`
              : '-'}
            // pace={`${clientData.goalPace.value} ${clientData.goalPace.type}`}
            imageUrl={clientData.Profile.avatar}
            name={clientData.Profile.fullname}
          />
          {clientData.SelectedProgram.title ? (
            <SelectedProgram
              programId={clientData.SelectedProgram.id}
              programTitle={clientData.SelectedProgram.title}
              programGoal={clientData.SelectedProgram.goal}
              programCode={clientData.SelectedProgram.code}
            />
          ) : (
            <NoProgram message={clientData.SelectedProgram.message} />
          )}
        </div>
        <div className={styles.numberProgressBox}>
          <TrainingInNumbers
            monthOfTraining={clientData.TrainingInNumbers.monthsOfTraining}
            completedWorkouts={
              clientData.TrainingInNumbers.completedWorkoutsCount
            }
            averagePace={clientData.TrainingInNumbers.averagePace.pace}
            // averagePace={`${clientData.TrainingInNumbers.averagePace.pace} ${clientData.TrainingInNumbers.averagePace.units}`}
          />
          <ProgressChartSection
            data={clientData.Progress}
          />
        </div>
      </div>
    </>
  );
}
