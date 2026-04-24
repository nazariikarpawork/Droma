"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./header.module.scss";
import Avatar from "../../../../public/images/avatar.svg";
import { NavigationMenu, Logout, CoachModal, Loader, DromaLogo } from "@/app/(components)";
import dynamic from "next/dynamic";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchCoachData } from "@/redux/coach/coach.slice";
import React from "react";
import { RootState } from "@/redux/store";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const coachData = useAppSelector((state: RootState) => state.coach.data);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchCoachData())
      .then(() => setIsLoading(false))
      .catch((error: any) => {
        console.error("Помилка запиту:", error);
        setIsLoading(false);
      });
  }, [dispatch]);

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
        <div className={styles.header__context}>
          <span className={styles.header__kicker}>Coach workspace</span>
          <span className={styles.header__date}>
            {new Date().toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </span>
        </div>
        <div className={styles.menu}>
          <div className={burgerMenuClasses} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <Link href={"/"} className={styles.header__logo}>
          <DromaLogo size="sm" />
        </Link>
        <div onClick={toggleModal} className={styles.header__account}>
          <div className={styles.header__imgBox}>
            {isLoading ? (
              <div className={styles.header__loader}>
                <Loader />
              </div>
            ) : (
              <Image
                src={coachData?.avatar || Avatar}
                alt=""
                className={styles.header__accountImage}
                width={40}
                height={40}
              />
            )}
          </div>
          <div className={styles.header__accountInfo}>
            <p className={styles.header__accountName}>
              {coachData?.profile ? coachData.profile.fullname : ""}
            </p>

            <p className={styles.header__accountPosition}>
              Droma coach
            </p>
          </div>
        </div>
      </div>
      <div className={styles.menuContent}>
        <div className={sideMenuClasses}>
          <span className={styles.sideMenu__label}>Menu</span>
          <NavigationMenu onNavigate={toggleMenu} />
          <div className={styles.logoutBox}>
            <Logout onNavigate={toggleMenu} />
          </div>
        </div>
      </div>
      <CoachModal isModalActive={isModalActive} toggleModal={toggleModal} />
    </header>
  );
};

export default dynamic(() => Promise.resolve(React.memo(Header)), {
  ssr: false,
});
