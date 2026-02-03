import styles from "./SideBar.module.scss";
import Image from "next/image";
import { NavigationMenu } from "@/app/(components)/index";
import Logo from "../.././../../public/images/logo/dromaLogo.png";
import Logout from "../../../../public/images/navigationMenuIcons/logout.svg";
import Link from "next/link";

const SideBar: React.FC = () => {
  return (
    <div className={styles.sideBar}>
      <Link href={'/'} className={styles.sideBar__logo}>
        <Image src={Logo} alt="Logo" width={72} height={72} />
      </Link>
      <div className={styles.sideBar__panel}>
        <div className={styles.sideBar__navigation}>
          <NavigationMenu />
        </div>
        <div className={styles.sideBar__logout}>
          <button className={styles.sideBar__logoutButton}>
            <Image
              src={Logout}
              alt="Logout"
              className={styles.sideBar__logoutButtonImg}
            />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
