import styles from "./ClientList.module.scss";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Client } from "@/redux/program/program.slice";
import NoClients from "../NoClients/NoClients";
import { PageContentLoader } from "@/app/(components)";

interface ClientsListProps {
  clients: Client[];
}

const ClientsList: React.FC<ClientsListProps> = ({ clients }) => {
  // const formatClientNameForUrl = (name: string) => {
  //   return name.toLowerCase().replace(/\s+/g, "-");
  // };

  // if (!clients || clients.length === 0) {
  //   return <NoClients text="No clients with this name were found" />;
  // }
  
  if (!clients || clients.length === 0) {
    return <PageContentLoader />;
  }

  return (
    <div className={styles.clientList}>
      {clients.map((client, index) => (
        <div key={index} className={styles.clientCard}>
          <Image
            src={client.avatar}
            alt="Client Photo"
            width={64}
            height={64}
            className={styles.clientAvatar}
          />
          <h4 className={styles.clientName}>{client.user.profile.fullname}</h4>
          <p className={styles.clientAge}>{client.age}</p>
          {/* <hr className={styles.customHr} /> */}
          <p className={styles.yearsOfTraining}>
            {client.yearsOfTraining === null
              ? "Not started yet"
              : `${client.yearsOfTraining} Years of training`}
          </p>
          {/* {client.yearsOfTraining === null ? (
            <div className={styles.clientBtn}>Not activity yet</div>
          ) : (
            <Link
              href={`/clients/${client.user._id}`}
              passHref
              className={styles.clientBtn}
            >
              View activity
            </Link>
          )} */}
          <Link
            href={`/clients/${client.user._id}`}
            passHref
            className={styles.clientBtn}
          >
            View activity
          </Link>
        </div>
      ))}
    </div>
  );
};

export default React.memo(ClientsList);
