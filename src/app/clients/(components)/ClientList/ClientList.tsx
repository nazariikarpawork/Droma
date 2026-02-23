"use client";
import styles from "./ClientList.module.scss";
import Image from "next/image";
import Photo from "../../../../../public/images/Photo.png";
import Link from "next/link";
import React from "react";
import { Client } from "@/redux/program/program.slice";
import NoClients from "../NoClients/NoClients";

interface ClientsListProps {
  clients: Client[];
}

const ClientsList: React.FC<ClientsListProps> = ({ clients }) => {
  const formatClientNameForUrl = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, "-");
  };


  if (!clients || clients.length === 0) {
    return <NoClients text="No clients with this name were found" />;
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
            className={styles.clientAvatar} // Додаємо клас для стилізації
          />
          <h4 className={styles.clientName}>{client.user.profile.fullname}</h4>
          <p className={styles.clientAge}>{client.age}</p>
          <hr className={styles.customHr} />
          <p className={styles.yearsOfTraining}>
            {client.yearsOfTraining === null
              ? "Not started training yet"
              : `${client.yearsOfTraining} Years of training`}
          </p>

          <Link
            href={`/clients/${formatClientNameForUrl(
              client.user.profile.fullname
            )}`}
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