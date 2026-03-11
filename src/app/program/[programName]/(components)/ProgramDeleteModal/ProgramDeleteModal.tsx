"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import styles from "./ProgramDeleteModal.module.scss";
import Modal from "react-modal";
import Image from "next/image";
import CloseIcon from "../../../../../../public/images/close.svg";
import { customStyles } from "@/app/(styles)/customStyles";
import { deleteProgram } from "@/redux/program/program.slice";
import { Delete } from "@/app/(svg)/AllSvg";
import { Title } from "@/app/(components)";

const ProgramDeleteModal: React.FC<{ programId: string }> = ({ programId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleDelete = () => {
    dispatch(deleteProgram(programId));
    toggleModal();
    router.push("/program");
  };

  return (
    <>
      <div className={styles.logout}>
        <button className={styles.logoutButton} onClick={toggleModal}>
          <Delete /> Delete Program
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
        
              {/* <Title className={styles.title}>Delete Program</Title> */}
              <Title text="Delete Program" black={true} />
  
            <p className={styles.text}>
              Are you sure you want to delete this program?
            </p>
            <div className={styles.buttons}>
              <button onClick={toggleModal} className={styles.canselBtn}>
                Cancel
              </button>
              <button onClick={handleDelete} className={styles.logoutBtn}>
                Delete
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProgramDeleteModal;
