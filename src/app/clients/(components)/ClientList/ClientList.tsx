import styles from "./ClientList.module.scss";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Client } from "@/redux/client/client.slice";
import NoClients from "../NoClients/NoClients";
import { PageContentLoader } from "@/app/(components)";
import Logo from '../../../../../public/images/logo/TFLogo.png'

interface ClientsListProps {
  clients: Client[];
  /** True until the client list has loaded; an empty list after that is a search with no matches. */
  isLoading: boolean;
}

const ClientsList: React.FC<ClientsListProps> = ({ clients, isLoading }) => {
  if (isLoading) {
    return <PageContentLoader />;
  }

  // Used to show the loader for any empty list, so a search with no matches
  // spun forever.
  if (clients.length === 0) {
    return <NoClients text="No clients match your search" />;
  }

  return (
    <div className={styles.clientList}>
      {clients.map((client, index) => (
        <div key={index} className={styles.clientCard}>
          {
          client?.avatar ? (
            <Image
              src={client.avatar}
              alt="Client Photo"
              width={64}
              height={64}
              className={styles.clientAvatar}
            />
          ) : (
            <Image
            src={Logo}
            alt="Client Photo"
            width={64}
            height={64}
            className={styles.clientAvatar}
          />
          )
        }
          <h4 className={styles.clientName}>{client.user.profile.fullname}</h4>
          <p className={styles.clientAge}>{client.age}</p>
          <p className={styles.yearsOfTraining}>
            {client.yearsOfTraining === null
              ? "Not started yet"
              : `${client.yearsOfTraining} Years of training`}
          </p>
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
