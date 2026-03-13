"use client";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchWeekOpen } from "../../../../../redux/clientInfo/clientInfo.slice";
import { PageContentLoader } from "@/app/(components)";
import WeekHeader from "./(components)/WeekHeader/WeekHeader";
import WeekInfo from "./(components)/WeekInfo/WeekInfo";
import { usePathname } from "next/navigation";
import NoWeekInfo from "./(components)/NoWeekInfo/NoWeekInfo";

function ProgramWeek() {
  const dispatch = useDispatch();
  const [weekData, setWeekData] = useState(null);
  const pathname = usePathname();
  const pathParts = pathname.split("/");
  const userId = pathParts[2];
  const week = pathParts[pathParts.length - 1];

  useEffect(() => {
    const fetchData = async () => {
      const actionResult = await dispatch(fetchWeekOpen({ userId, week }));
      const data = actionResult.payload;
      setWeekData(data);
    };

    fetchData().catch(console.error);
  }, [dispatch, userId, week]);

  console.log(weekData, "weekData");

  return (
    <>
      {weekData ? (
        <>
          <WeekHeader data={weekData} />
          {weekData.date.start ? (
            <>
              <WeekInfo weekData={weekData} />
            </>
          ) : (
            <NoWeekInfo/>
          )}
        </>
      ) : (
        <PageContentLoader />
      )}
    </>
  );
}

export default ProgramWeek;
