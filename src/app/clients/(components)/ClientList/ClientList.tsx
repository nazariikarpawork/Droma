"use client";
import styles from "./ClientList.module.scss";
import Image from "next/image";
import Photo from "../../../../../public/images/Photo.png";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {Client, fetchAllClients} from "../../../../redux/client/client.slice"
import { useEffect } from "react";
import React from "react";

const ClientsList: React.FC = () => {
  const dispatch = useDispatch();
  const fetchedClients = useSelector((state: RootState) => state.client.clients) as Client[];
  const isLoading = useSelector((state: RootState) => state.client.isLoading);

  useEffect(() => {
    dispatch(fetchAllClients());
  }, [dispatch]);

  const formatClientNameForUrl = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  console.log("Clients:", fetchedClients);

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.clientList}>
      {fetchedClients.users && fetchedClients.users.length > 0 ? (
        fetchedClients.users.map((client, index) => (
          <div key={index} className={styles.clientCard}>
            <Image src={Photo} alt="Client Photo" width={64} height={64} />
            <h4 className={styles.clientName}>{client.profile.fullname}</h4>
            <p className={styles.clientAge}>{client.age} y.o.</p>
            <hr className={styles.customHr} />
            {/* Припустимо, що інші поля існують у вашому об'єкті client */}
            <p className={styles.yearsOfTraining}>
              {client.yearsOfTraining} Years of training
            </p>
            <Link
              href={`/clients/${formatClientNameForUrl(client.profile.fullname)}`}
              passHref
              className={styles.clientBtn}
            >
              View activity
            </Link>
          </div>
        ))
      ) : (
        <div>No clients available.</div>
      )}
    </div>
  );
};
 export default React.memo(ClientsList)