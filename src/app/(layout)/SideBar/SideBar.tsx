import styles from "./SideBar.module.scss";
import Image from "next/image";
import { NavigationMenu, Logout } from "@/app/(components)/index";
import Logo from "../.././../../public/images/logo/dromaLogo.png";
import Link from "next/link";

const SideBar: React.FC = () => {
  return (
    <div className={styles.sideBar}>
      <Link href={'/'} className={styles.sideBar__logo}>
        <Image src={Logo} alt="Logo" width={72} height={72} />
      </Link>
      <div className={styles.sideBar__panel}>
        <div className={styles.sideBar__navigation}>
          <NavigationMenu/>
        </div>
        <Logout/>
      </div>
    </div>
  );
};

export default SideBar;
