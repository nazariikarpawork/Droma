import React from "react";
import styles from "./ClientProfile.module.scss";
import Image from "next/image";
import Logo from "../../../../../../public/images/logo/TFLogo.png"

interface ClientProfileProps {
  goal?: string | null;
  goalPace?: string;
  imageUrl: string;
  name: string;
}

const ClientProfile: React.FC<ClientProfileProps> = ({
  goal = "",
  goalPace,
  imageUrl,
  name,
}) => {

  // The backend sends "-" for a runner without a photo; next/image can't parse
  // it as a URL and threw, taking the client page down.
  const avatarUrl = imageUrl && imageUrl !== "-" ? imageUrl : Logo;

  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileItem}>
        <div className={styles.profileImageWrapper}>
          <Image
            src={avatarUrl}
            alt={name}
            className={styles.profileImage}
            width={80}
            height={80}
          />
        </div>
        <div className={styles.profileName}>{name}</div>
      </div>

      <div className={styles.profileItem}>
        <div className={styles.profileGoal}>
          Goal: <span>{goal}</span>
        </div>
      </div>

      <div className={styles.profileItem}>
        <div className={styles.profilePace}>
          Goal Pace: <span>{goalPace}</span>
        </div>
      </div>
    </div>
  );
};

export default ClientProfile;
