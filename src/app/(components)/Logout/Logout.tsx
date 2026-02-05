"use client";
import React, { useState } from "react";
import styles from "./Logout.module.scss";
import Image from "next/image";
import LogoutImg from "../../../../public/images/logout.svg";
import Modal from "react-modal";
import CloseIcon from "../../../../public/images/close.svg";
import { customStyles } from "@/app/(styles)/customStyles";

const Logout: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleLogoutClick = () => {
    toggleModal();
    if (onNavigate) {
      onNavigate();
    }
  };

  return (
    <>
      <div className={styles.logout}>
        <button className={styles.logoutButton} onClick={handleLogoutClick}>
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
              <button className={styles.logoutBtn}>Log out</button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Logout;
