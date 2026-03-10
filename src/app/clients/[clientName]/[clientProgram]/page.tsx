"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProgramWeeks } from "@/redux/clientInfo/clientInfo.slice";
import { BackNav, PageContentLoader, Title } from "@/app/(components)";
import WeeksList from "./(components)/WeeksList/WeeksList";
import styles from "./ClientProgram.module.scss";

function ClientProgram() {
  const dispatch = useDispatch();
  const weeksData = useSelector((state) => state.clientInfo.programWeeks);
  const isLoading = useSelector((state) => state.clientInfo.isLoading);
  const [userId, setUserId] = useState("");

  console.log(weeksData, 'weekData')

  useEffect(() => {
    const pathParts = window.location.pathname.split("/");
    const extractedUserId = pathParts[pathParts.length - 2];

    if (!isLoading) {
      if (weeksData === null) {
        console.log("No weeksData, making request...");
        dispatch(getAllProgramWeeks(extractedUserId));
      } else if (weeksData.clientInfo?.id !== extractedUserId) {
        console.log("ID mismatch, making request...");
        dispatch(getAllProgramWeeks(extractedUserId));
      }
    }
    setUserId(extractedUserId);
  }, [isLoading]); 

  return (
    <div className={styles.clientProgramBox}>
      <div className={styles.programNav}>
        <BackNav
          backText={"My Clients"}
          backPath={"/clients"}
          middleText={weeksData?.clientInfo?.name ?? ""}
          middlePath={`/clients/${weeksData?.clientInfo?.id ?? ""}`}
          currentText={"Weeks of the Program"}
        />
      </div>
      <div className={styles.programTitle}>
        <Title text="Weeks of the Program" />
      </div>
      {isLoading ? <PageContentLoader /> : <WeeksList weeksData={weeksData} />}
    </div>
  );
}

export default ClientProgram;
