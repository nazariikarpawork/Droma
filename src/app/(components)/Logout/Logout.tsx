"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import styles from "./Logout.module.scss";
import Image from "next/image";
import LogoutImg from "../../../../public/images/logout.svg";
import Modal from "react-modal";
import CloseIcon from "../../../../public/images/close.svg";
import { customStyles } from "@/app/(styles)/customStyles";
import { clearUser } from "../../../redux/user/user.slice";
import { clearClients } from "@/redux/client/client.slice";
import Cookie from "js-cookie";
import { clearCoachData } from "@/redux/coach/coach.slice";

const Logout: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    // Очищення localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    // Cookie.remove('token');
    // Cookie.remove('refreshToken');

    // Очищення Redux стану
    dispatch(clearUser());
    dispatch(clearClients());
    dispatch(clearCoachData());

    // Закриття модального вікна
    toggleModal();

    // Перенаправлення на сторінку входу або іншу сторінку
    router.push("/login");
  };

  const handleClick =
    (
      onNavigate: (() => void) | undefined,
      toggleModal: { (): void; (): void }
    ) =>
    () => {
      if (onNavigate) {
        onNavigate();
      }
      if (toggleModal) {
        toggleModal();
      }
    };

  return (
    <>
      <div className={styles.logout}>
        <button
          className={styles.logoutButton}
          onClick={handleClick(onNavigate, toggleModal)}
        >
          <Image
            src={LogoutImg}
            alt="Logout"
            className={styles.logoutButtonImg}
          />
          Logout
        </button>
      </div>
      <Modal
        isOpen={isOpen}
        onRequestClose={toggleModal}
        contentLabel="Logout Modal"
        style={customStyles}
        bodyOpenClassName={styles.bodyOpen}
        ariaHideApp={false}
      >
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalBody}>
          <div className={styles.modalContent}>
            <div style={{ textAlign: "center" }}>
              <h2 className={styles.title}>Log out</h2>
            </div>
            <p className={styles.text}>Are you sure you want to log out?</p>
            <div className={styles.buttons}>
              <button onClick={toggleModal} className={styles.canselBtn}>
                Cancel
              </button>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Log out
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Logout;
