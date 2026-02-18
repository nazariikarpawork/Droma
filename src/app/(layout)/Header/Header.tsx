"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./header.module.scss";
import MockCoachIcon from "../../../../public/images/Photo.svg";
import Logo from "../../../../public/images/logo/dromaLogo.png";
import { NavigationMenu, Logout, CoachModal } from "@/app/(components)";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import { fetchCoachData } from "@/redux/coach/coach.slice";
import React from "react";
import { RootState } from "@/redux/store";

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const coachData = useSelector((state: RootState) => state.coach.data);
console.log(coachData, 'data1')
  useEffect(() => {
    dispatch(fetchCoachData())
      .catch((error: any) => {
        console.error("Помилка запиту:", error);
      });
  }, []);
  

  const [isMenuActive, setMenuActive] = useState(false);
  const [isModalActive, setModalActive] = useState(false);

  const toggleMenu = () => setMenuActive(!isMenuActive);
  const toggleModal = () => setModalActive(!isModalActive);

  const burgerMenuClasses = `${styles.burgerMenu} ${
    isMenuActive ? styles.active : ""
  }`;
  const sideMenuClasses = `${styles.sideMenu} ${
    isMenuActive ? styles.active : ""
  }`;

  


  return (
    <header className={styles.header}>
      <div className={styles.header__content}>
        <div className={styles.menu}>
          <div className={burgerMenuClasses} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <Link href={"/"} className={styles.header__logo}>
          <Image src={Logo} alt="Logo" width={48} height={48} />
        </Link>
        <div onClick={toggleModal} className={styles.header__account}>
          <Image
            src={coachData?.avatar}
            alt="Avatar"
            className={styles.header__accountImage}
            width={40} 
            height={40}
          />
          <div className={styles.header__accountInfo}>
          <p className={styles.header__accountName}>
            {coachData?.profile ? coachData.profile.fullname : 'Loading...'}
          </p>

            <p className={styles.header__accountPosition}>
              Droma Fitness coach
            </p>
          </div>
        </div>
      </div>
      <div className={styles.menuContent}>
        <div className={sideMenuClasses}>
          <NavigationMenu onNavigate={toggleMenu} />
          <div className={styles.ddd}>
            <Logout onNavigate={toggleMenu} />
          </div>
        </div>
      </div>
      <CoachModal isModalActive={isModalActive} toggleModal={toggleModal} />

    </header>
  );
};

export default dynamic(() => Promise.resolve(React.memo(Header)), { ssr: false });
// export default Header;