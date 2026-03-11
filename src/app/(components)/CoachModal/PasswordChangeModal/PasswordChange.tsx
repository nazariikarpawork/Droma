"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./PasswordChange.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import { PasswordInput, Title } from "../..";
import { changePassword } from "@/redux/coach/coach.slice";
import ButtonWithLoader from "../../ButtonWithLoader/ButtonWithLoader";

interface PasswordChangeProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const PasswordChange: React.FC<PasswordChangeProps> = ({
  isModalActive,
  toggleModal,
}) => {
  const dispatch = useDispatch();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [repeatNewPassword, setRepeatNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [oldPasswordError, setOldPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonActive, setIsButtonActive] = useState(false);

  useEffect(() => {
    setIsButtonActive(
      currentPassword !== "" && newPassword !== "" && repeatNewPassword !== ""
    );
  }, [currentPassword, newPassword, repeatNewPassword]);

  const handlePasswordChange = async () => {
    setPasswordError("");
    setOldPasswordError("");
    setIsLoading(true); // Start loading

    if (!isButtonActive) {
      setPasswordError("Please fill in all fields");
      setIsLoading(false); // Stop loading if validation fails
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "Your new password cannot be the same as your current password"
      );
      setIsLoading(false);
      return;
    }

    if (newPassword !== repeatNewPassword) {
      setPasswordError("New passwords do not match");
      setIsLoading(false);
      return;
    }

    // Additional validations as needed...

    try {
      const result = await dispatch(
        changePassword({ currentPassword, newPassword, repeatNewPassword })
      );

      // Process the result here...
    } catch (error) {
      // Handle unexpected errors...
    } finally {
      setIsLoading(false); // Ensure loading is stopped regardless of the outcome
    }
  };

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
        {/* <h2 className={styles.title}>Change password</h2> */}
        <Title text="Change password" black={true} />
        <div className={styles.inputItem}>
          <label>Current password</label>
          <PasswordInput
            id="current-password"
            value={currentPassword}
            onChange={setCurrentPassword}
            placeholder="Enter your current password"
          />
          {oldPasswordError && (
            <div className={styles.error}>{oldPasswordError}</div>
          )}
        </div>
        <div className={styles.inputItem}>
          <label>Create new password</label>
          <PasswordInput
            id="new-password"
            value={newPassword}
            onChange={setNewPassword}
            placeholder="Enter new password"
          />
        </div>
        <div className={styles.inputItem}>
          <label>Repeat new password</label>
          <PasswordInput
            id="repeat-new-password"
            value={repeatNewPassword}
            onChange={setRepeatNewPassword}
            placeholder="Repeat your new password"
          />
          <div
            className={`${styles.error} ${passwordError ? styles.visible : ""}`}
          >
            {passwordError}
          </div>
        </div>
        <div
          className={`${styles.submitBtn} ${
            isButtonActive ? styles.active : ""
          }`}
        >
          <ButtonWithLoader
            isLoading={isLoading}
            disabled={!isButtonActive || isLoading}
            onClick={handlePasswordChange}
            zeroMargins={true}
          >
            Change Password
          </ButtonWithLoader>
        </div>
      </div>
    </Modal>
  );
};

export default dynamic(() => Promise.resolve(React.memo(PasswordChange)), {
  ssr: false,
});
