import React from "react";
import styles from "./ClientProfile.module.scss";
import Image from "next/image";

interface ClientProfileProps {
  goal?: string | null;
  pace?: string;
  imageUrl?: string;
  name?: string;
  age?: string;
}

const ClientProfile: React.FC<ClientProfileProps> = ({
  goal = "",
  pace,
  imageUrl,
  name,
  age,
}) => {
  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileItem}>
        <div className={styles.profileImageWrapper}>
          <Image
            src={imageUrl}
            alt={name}
            className={styles.profileImage}
            width={100}
            height={100}
          />
        </div>
        <div className={styles.profileName}>{name}</div>
        <div className={styles.profileAge}>{age}</div>
      </div>

      <div className={styles.profileItem}>
        <div className={styles.profileGoal}>
          Goal: <span>{goal}</span>
        </div>
      </div>

      <div className={styles.profileItem}>
        <div className={styles.profilePace}>
          Goal Pace: <span>{pace}</span>
        </div>
      </div>
    </div>
  );
}

export default ClientProfile;
