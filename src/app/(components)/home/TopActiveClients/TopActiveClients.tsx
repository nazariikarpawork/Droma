"use client"
import React, { useEffect } from "react";
import styles from "./TopActiveClients.module.scss";
import Image from "next/image";
import Photo from "../../../../../public/images/Photo.png";
import { Title } from "../../../(components)/index";
import { useDispatch, useSelector } from "react-redux";
import { fetchTopClients } from "@/redux/client/client.slice";

// const clients = [
//   {
//     name: "Braylon Ewing",
//     age: 24,
//     yearsOfTraining: "1,3",
//     completedWorkouts: 1264,
//   },
//   {
//     name: "Arielle Murphy",
//     age: 28,
//     yearsOfTraining: "2,1",
//     completedWorkouts: 1500,
//   },
//   {
//     name: "Easton James",
//     age: 30,
//     yearsOfTraining: "3,5",
//     completedWorkouts: 2000,
//   },
//   {
//     name: "Keira Hail",
//     age: 22,
//     yearsOfTraining: "1",
//     completedWorkouts: 1120,
//   },
// ];

const TopActiveClients: React.FC = () => {
  const dispatch = useDispatch();

  const clients = useSelector((state) => state.client.clients);
  const isLoading = useSelector((state) => state.client.isLoading);
 
  useEffect(() => {
    dispatch(fetchTopClients());
  }, [dispatch]);

  useEffect(() => {
    console.log("Top Clients Data:", clients);
  }, [clients]);


  return (
    <div className={styles.topActiveClients}>
      <div className={styles.titleSection}>
        <Title text="Top active clients" />
      </div>
      <div className={styles.clientsList}>
      {clients.topUserIds && clients.topUserIds.map((userId: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | React.PromiseLikeOfReactNode | null | undefined, index: React.Key | null | undefined) => (
        <div className={styles.userProfile} key={index}>
          {userId}
        </div>
      ))}
        {/* {clients.map((client, index) => (
          <div key={index} className={styles.userProfile}>
            <div className={styles.avatar}>
              <Image className={styles.avatarImg} src={Photo} alt={`${client.name} avatar`} />
            </div>
            <div className={styles.userInfo}>
              <h3>{client.name}</h3>
              <p>{client.age} y.o.</p>
              <hr className={styles.line} color="#EDEDED" />
            </div>

            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span>{client.yearsOfTraining}</span>
                <span>Years of training</span>
              </div>
              <div className={styles.statItem}>
                <span>{client.completedWorkouts}</span>
                <span>Completed workouts</span>
              </div>
            </div>
          </div>
        ))} */}
      </div>
    </div>
  );
};

export default TopActiveClients
