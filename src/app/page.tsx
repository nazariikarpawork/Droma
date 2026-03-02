"use client";
import { NextPage } from "next";
import styles from "./(styles)/Home.module.scss";
import {
  NewClients,
  PageContentLoader,
  PopularProgramChart,
  TopActiveClients,
  WeekStat,
} from "./(components)";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllClients,
  fetchNewClientsThisWeek,
  fetchThisWeek,
  fetchTopClients,
} from "@/redux/client/client.slice";
import NoHomeClients from "./(components)/home/NoClientsHome/NoClientsHome";
import { fetchPopularPrograms } from "@/redux/program/program.slice";

const Home: NextPage = () => {
  const dispatch = useDispatch();
  const topClients = useSelector((state) => state.client.topClients);
  const thisWeekStat = useSelector((state) => state.client.thisWeekStat);
  const newClientsThisWeek = useSelector(
    (state) => state.client.newClientsThisWeek
  );
  const userInfo = useSelector(
    (state) => state.user.userInfo
  );
  const popularPrograms = useSelector((state) => state.program.popularPrograms);
  const isLoading = useSelector((state) => state.client.isLoading);
  const userCount = useSelector((state) => state.client.clients.userCount);

// console.log(userInfo, 'userInfo123')


  useEffect(() => {

    if (!userCount) {
      dispatch(fetchAllClients());
    }

    if (!topClients || topClients.length === 0) {
      dispatch(fetchTopClients());
    }

    if (!thisWeekStat || thisWeekStat.length === 0) {
      dispatch(fetchThisWeek());
    }

    if (!newClientsThisWeek || newClientsThisWeek.length === 0) {
      dispatch(fetchNewClientsThisWeek());
    }
    
    if (!popularPrograms || popularPrograms.length === 0) {
      dispatch(fetchPopularPrograms());
    }


  }, [dispatch]);

  if (isLoading) {
    return <PageContentLoader/>;
  }

  return (
    <>
      {userCount === 0 ? (
        <NoHomeClients text="When you have clients, here will be information about the activity"/>
      ) : (
        <>
          <div>
            <TopActiveClients clients={topClients} />
          </div>
          <div className={styles.container}>
            <div className={styles.chartContainer}>
              <WeekStat thisWeekStat={thisWeekStat} />
              <PopularProgramChart popularPrograms={popularPrograms.mostPopularPrograms} />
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

// export default React.memo(Home);
