import { NextPage } from 'next';
import styles from './(styles)/Home.module.scss';
import { NewClients, PopularProgramChart, TopActiveClients, WeekStat } from './(components)';
import React from 'react';

const Home: NextPage = () => {
  return (
    <>
      <div>
        <TopActiveClients />
      </div>
      <div className={styles.container}>
        <div className={styles.chartContainer}>
          <WeekStat />
          <PopularProgramChart />
        </div>
        <div className={styles.clientContainer}>
          <NewClients />
        </div>
      </div>
    </>
  );
};

export default React.memo(Home);
