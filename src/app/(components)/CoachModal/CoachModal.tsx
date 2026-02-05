"use client";
import React, { useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./CoachModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const CoachModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
}) => {


  return (
    <Modal
      isOpen={isModalActive}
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
            <h2 className={styles.title}>Personal information</h2>
          </div>
          <div>
            <p>Change photo</p>
          </div>
          <div>
            
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CoachModal;
