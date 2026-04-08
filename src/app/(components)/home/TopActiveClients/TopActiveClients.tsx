import React from "react";
import styles from "./TopActiveClients.module.scss";
import Image from "next/image";
import Logo from "../../../../../public/images/logo/TFLogo.png";
import { Title } from "../../../(components)/index";
import NoTopActive from "./NoTopActiveClients/NoTopActiveClients";
import { TopClientsResponse } from "@/redux/client/client.slice";
interface TopActiveClientsProps {
  /** [] until the request lands. */
  clients: TopClientsResponse | [];
}

const TopActiveClients: React.FC<TopActiveClientsProps> = React.memo(
  ({ clients }) => {
    const topUsers = Array.isArray(clients) ? [] : clients.topUsers;

    return (
      <div className={styles.topActiveClients}>
        <div className={styles.titleSection}>
          <Title text="Top active clients" />
        </div>
        <div className={styles.clientsList}>
          {topUsers && topUsers.length > 0 ? (
            topUsers.map((client) => {
              // null for runners without a photo; a null src made next/image
              // throw and took the page down.
              const avatarUrl = client.avatarUrl || Logo;

              return (
                <div key={client._id} className={styles.userProfile}>
                  <div className={styles.avatar}>
                    <Image
                      className={styles.avatarImg}
                      src={avatarUrl}
                      alt={`${client.profile.fullname} avatar`}
                      width={64}
                      height={64}
                    />
                  </div>
                  <div className={styles.userInfo}>
                    <h3>{client.profile.fullname}</h3>
                    <p>
                      Age:{" "}
                      {new Date().getFullYear() -
                        new Date(client.profile.dateOfBirth ?? "").getFullYear()}{" "}
                      y.o.
                    </p>
                    <hr className={styles.line} color="#EDEDED" />
                  </div>

                  <div className={styles.stats}>
                    <div className={styles.statItem}>
                      <span>{client.yearsOfTraining}</span>
                      <span>Years of training</span>
                    </div>
                    <div className={styles.statItem}>
                      <span>{client.workoutCount}</span>
                      <span>Completed workouts</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NoTopActive text={"No top clients were found"} />
          )}
        </div>
      </div>
    );
  }
);

export default TopActiveClients;
