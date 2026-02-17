"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./CoachModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo } from "@/redux/user/user.slice";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const CoachModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
}) => {
  const dispatch = useDispatch();
  // Select the userInfo from the state
  const userInfo = useSelector((state) => state.user.userInfo);
  const isLoading = useSelector((state) => state.user.isLoading);

  useEffect(() => {
    if (isModalActive) {
      dispatch(fetchUserInfo())
        .unwrap()
        .then(() => setIsLoading(false)) // Set loading to false when data is fetched
        .catch(() => setIsLoading(false)); // Also set to false on error
    }
  }, [isModalActive, dispatch]);

  // You can directly use isLoading from the store if it's available
  if (isLoading) {
    return <div>Loading...</div>; // Or any other loading indicator
  }


  return (
    <Modal
    isOpen={isModalActive}
    onRequestClose={toggleModal}
    contentLabel="Modal"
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
          <h2 className={styles.title}>Personal information</h2>
          <div className={styles.profilePicture}>
            {/* <Image 
              src="/path/to/user/profile/picture.jpg" // You need to update this path
              alt="Profile Picture" 
              width={100} 
              height={100} 
              className={styles.profileImage}
            /> */}
            <button className={styles.changePhotoButton}>Change photo</button>
          </div>
          <form className={styles.userInfoForm}>
            <label htmlFor="fullName" className={styles.label}></label>
            <input type="text" id="fullName" className={styles.input} defaultValue={userInfo.name} />
            <label htmlFor="email" className={styles.label}>Email</label>
            <input type="email" id="email" className={styles.input} defaultValue="email@email.com" />
            
            <label htmlFor="code" className={styles.label}>Code</label>
            <input type="text" id="code" className={styles.input} defaultValue="12345678" />
            
            <button className={styles.changePasswordButton}>Change password</button>
            <button type="submit" className={styles.saveButton}>Save</button>
          </form>
        </div>
      </div>
    </div>
  </Modal>
  );
};

export default CoachModal;
