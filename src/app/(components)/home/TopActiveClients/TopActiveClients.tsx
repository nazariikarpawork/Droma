import React from "react";
import styles from "./TopActiveClients.module.scss";
import Image from "next/image";
import Logo from "../../../../../public/images/logo/TFLogo.png";
import { Title } from "../../../(components)/index";
import NoTopActive from "./NoTopActiveClients/NoTopActiveClients";
interface ClientProfile {
  averagePace: {
    pace: string;
    units: string;
  };
  dateOfBirth: string;
  fullname: string;
  goalPace: {
    pace: string;
    units: string;
  };
  trainingPreferences: string;
  workouts: string[];
}
interface Client {
  avatarUrl: any;
  profile: ClientProfile;
  workoutCount: number;
  _id: string;
  yearsOfTraining: string;
}

interface TopActiveClientsProps {
  clients: {
    avatarUrl: string;
    topUsers: Client[];
  };
}

const TopActiveClients: React.FC<TopActiveClientsProps> = React.memo(
  ({ clients }) => {
    console.log(clients, "Top Users");
    return (
      <div className={styles.topActiveClients}>
        <div className={styles.titleSection}>
          <Title text="Top active clients" />
        </div>
        <div className={styles.clientsList}>
          {clients.topUsers && clients.topUsers.length > 0 ? (
            clients.topUsers.map((client) => {
              const avatarUrl =
                client.avatarUrl !== "" ? client.avatarUrl : Logo;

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
                        new Date(client.profile.dateOfBirth).getFullYear()}{" "}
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
            <NoTopActive text={"No top clients were found"}/>
          )}
        </div>
      </div>
    );
  }
);

export default TopActiveClients;
