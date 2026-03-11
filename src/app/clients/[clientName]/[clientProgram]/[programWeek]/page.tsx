"use client";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchWeekOpen } from "../../../../../redux/clientInfo/clientInfo.slice"; // Змініть шлях до файлу вашого slice
import styles from "../ClientProgram.module.scss";
import { BackNav, PageContentLoader, Title } from "@/app/(components)";
import WeekHeader from "./(components)/WeekHeader/WeekHeader";
import WeekInfo from "./(components)/WeekInfo/WeekInfo";
import { usePathname } from "next/navigation";

function ProgramWeek() {
  const dispatch = useDispatch();
  const [weekData, setWeekData] = useState(null);
  const pathname = usePathname();
  const pathParts = pathname.split('/');
  const userId = pathParts[2];
  const week = pathParts[pathParts.length - 1];

  useEffect(() => {
    const fetchData = async () => {
      const actionResult = await dispatch(fetchWeekOpen({ userId, week }));
      const data = actionResult.payload;
      console.log(data, "data");
      setWeekData(data);
    };

    fetchData().catch(console.error);
  }, [dispatch, userId, week]);

  // if(){
  //   <PageContentLoader/>
  // }

  return (
    <>
      {weekData ? (
        <>
          <WeekHeader data={weekData} />
          <WeekInfo weekData={weekData}/>
        </>
      ) : (
        <PageContentLoader />
      )}
    </>
  );
}

export default ProgramWeek;
