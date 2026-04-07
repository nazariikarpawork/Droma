"use client";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getAllProgramWeeks } from "@/redux/clientInfo/clientInfo.slice";
import { BackNav, PageContentLoader, Title } from "@/app/(components)";
import WeeksList from "./(components)/WeeksList/WeeksList";
import styles from "./ClientProgram.module.scss";

function ClientProgram() {
  const dispatch = useAppDispatch();
  const weeksData = useAppSelector((state) => state.clientInfo.programWeeks);
  const isLoading = useAppSelector((state) => state.clientInfo.isLoading);

  useEffect(() => {
    const pathParts = window.location.pathname.split("/");
    const extractedUserId = pathParts[pathParts.length - 2];

    if (!isLoading) {
      if (weeksData === null) {
        dispatch(getAllProgramWeeks(extractedUserId));
      } else if (weeksData.clientInfo?.id !== extractedUserId) {
        dispatch(getAllProgramWeeks(extractedUserId));
      }
    }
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
