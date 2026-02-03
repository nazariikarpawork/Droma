import styles from "./Header.module.scss";
import MockCoachIcon from "../../../../public/images/Photo.svg";
import Image from "next/image";

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__content}>
        <div className={styles.header__account}>
          <div className={styles.header__accountImage}>
            <Image src={MockCoachIcon} alt="Coach Icon" />
          </div>
          <div className={styles.header__accountInfo}>
            <p className={styles.header__accountName}>Coach Full Name</p>
            <p className={styles.header__accountPosition}>Droma Fitness coach</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
