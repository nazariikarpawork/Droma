"use client";
import { NextPage } from "next";
import styles from "./(styles)/Home.module.scss";
import {
  NewClients,
  PageContentLoader,
  PageIntro,
  PopularProgramChart,
  TopActiveClients,
  WeekStat,
} from "./(components)";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  fetchAllClients,
  fetchNewClientsThisWeek,
  fetchThisWeek,
  fetchTopClients,
} from "@/redux/client/client.slice";
import NoHomeClients from "./(components)/home/NoClientsHome/NoClientsHome";
import { fetchPopularPrograms } from "@/redux/program/program.slice";

const Home: NextPage = () => {
  const dispatch = useAppDispatch();
  const topClients = useAppSelector((state) => state.client.topClients);
  const thisWeekStat = useAppSelector((state) => state.client.thisWeekStat);
  const newClientsThisWeek = useAppSelector(
    (state) => state.client.newClientsThisWeek
  );
  const userInfo = useAppSelector(
    (state) => state.user.userInfo
  );
  const popularPrograms = useAppSelector((state) => state.program.popularPrograms);
  const isLoading = useAppSelector((state) => state.client.isLoading);
  const userCount = useAppSelector((state) =>
    Array.isArray(state.client.clients) ? undefined : state.client.clients.userCount
  );

  // Each slot holds [] until its request lands, then the response object.
  const notLoaded = (value: unknown) => Array.isArray(value) && value.length === 0;

  useEffect(() => {

    if (!userCount) {
      dispatch(fetchAllClients());
    }

    if (notLoaded(topClients)) {
      dispatch(fetchTopClients());
    }

    if (notLoaded(thisWeekStat)) {
      dispatch(fetchThisWeek());
    }

    if (notLoaded(newClientsThisWeek)) {
      dispatch(fetchNewClientsThisWeek());
    }

    // Also true for an empty bare-array response, as before.
    if (notLoaded(popularPrograms)) {
      dispatch(fetchPopularPrograms());
    }


  }, [dispatch]);

  if (isLoading) {
    return <PageContentLoader/>;
  }

  return (
    <>
      <PageIntro
        num="01"
        kicker="Dashboard"
        title="Overview"
        description="How your clients are training this week."
      />
      {userCount === 0 ? (
        <NoHomeClients text="When you have clients, here will be information about the activity"/>
      ) : (
        <>
          <div className={styles.topSection}>
            <TopActiveClients clients={topClients} />
          </div>
          <div className={styles.container}>
            <div className={styles.chartContainer}>
              <WeekStat thisWeekStat={thisWeekStat} />
              {/* The backend sends a bare array for up to three programs and
                  wraps it in mostPopularPrograms only when it adds "Others";
                  reading the wrapper alone left small trainers with no chart. */}
              <PopularProgramChart
                popularPrograms={
                  Array.isArray(popularPrograms)
                    ? popularPrograms
                    : popularPrograms.mostPopularPrograms
                }
              />
            </div>
            <div className={styles.clientContainer}>
              <NewClients newClientsThisWeek={newClientsThisWeek} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default dynamic(() => Promise.resolve(Home), { ssr: false });