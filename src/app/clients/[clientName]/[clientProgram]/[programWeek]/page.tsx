"use client";
import React, { useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import {
  fetchWeekOpen,
  type ProgramWeekDetail,
  type WeekOpen,
} from "../../../../../redux/clientInfo/clientInfo.slice";
import { PageContentLoader } from "@/app/(components)";
import WeekHeader from "./(components)/WeekHeader/WeekHeader";
import WeekInfo from "./(components)/WeekInfo/WeekInfo";
import { usePathname } from "next/navigation";
import NoWeekInfo from "./(components)/NoWeekInfo/NoWeekInfo";

/** getWeekOpen dates a week from that week's Monday, so a start date means it found the week. */
const isDatedWeek = (
  data: WeekOpen
): data is WeekOpen & { currentWeek: ProgramWeekDetail } =>
  Boolean(data.date.start);

function ProgramWeek() {
  const dispatch = useAppDispatch();
  const [weekData, setWeekData] = useState<WeekOpen | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const pathname = usePathname();
  const pathParts = pathname.split("/");
  const userId = pathParts[2];
  const week = pathParts[pathParts.length - 1];

  useEffect(() => {
    const fetchData = async () => {
      const actionResult = await dispatch(fetchWeekOpen({ userId, week }));
      // A rejected fetch carries its error message as the payload; stored as
      // week data it made `weekData.date.start` throw.
      if (!fetchWeekOpen.fulfilled.match(actionResult)) {
        setLoadError((actionResult.payload as string | undefined) ?? "Unknown error");
        return;
      }
      setWeekData(actionResult.payload);
    };

    fetchData().catch(console.error);
  }, [dispatch, userId, week]);

  console.log(weekData, "weekData");

  if (loadError) {
    return <NoWeekInfo text={`Could not load this week: ${loadError}`} />;
  }

  return (
    <>
      {weekData ? (
        <>
          <WeekHeader data={weekData} />
          {isDatedWeek(weekData) ? (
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
