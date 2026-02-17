"use client";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "./WeekStat.module.scss";
import { Title } from "../../../(components)/index";
import { fetchThisWeek } from "@/redux/client/client.slice";

const WeekStat: React.FC = () => {
  const dispatch = useDispatch();
  // Використовуйте селектори для отримання даних з Redux store
  // const data = useSelector(selectSomeData);

  useEffect(() => {
    // Викликайте дію fetchThisWeek при монтуванні компоненту
    dispatch(fetchThisWeek());
  }, [dispatch]);


  return (
    <div className={styles.weekbox}>
      <Title text="This week" />
      <div className={styles.summaryStats}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>47</span>{" "}
          <span className={styles.statName}>workouts</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>5</span>{" "}
          <span className={styles.statName}>new clients</span>
        </div>
      </div>
    </div>
  );
};

export default WeekStat;
