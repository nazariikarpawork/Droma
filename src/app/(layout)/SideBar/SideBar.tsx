"use client"
import styles from "./SideBar.module.scss";
import { NavigationMenu, Logout, DromaLogo } from "@/app/(components)/index";
import Link from "next/link";
import dynamic from "next/dynamic";

const SideBar: React.FC = () => {
  return (
    <div className={styles.sideBar}>
      <Link href="/" className={styles.sideBar__logo} passHref>
        <DromaLogo />
      </Link>
      <div className={styles.sideBar__panel}>
        <div className={styles.sideBar__navigation}>
          <span className={styles.sideBar__label}>Workspace</span>
          <NavigationMenu/>
        </div>
        <div className={styles.sideBar__footer}>
          <Logout/>
          <span className={styles.sideBar__ghost} aria-hidden="true">D</span>
        </div>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(SideBar), { ssr: false });
