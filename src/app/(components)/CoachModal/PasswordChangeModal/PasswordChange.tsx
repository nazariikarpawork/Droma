"use client";
import React, { useEffect, useState } from "react";
import styles from "./PasswordChange.module.scss";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import { PasswordInput } from "../..";
import { changePassword } from "@/redux/coach/coach.slice";
import ModalShell from "../../ModalShell/ModalShell";
import { AppDispatch } from "@/redux/store";

interface PasswordChangeProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const PasswordChange: React.FC<PasswordChangeProps> = ({ isModalActive, toggleModal }) => {
  const dispatch = useDispatch<AppDispatch>();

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

  // Clear the fields whenever the dialog is dismissed so a reopen never shows
  // a half-filled form (or a stale error) from the previous attempt.
  useEffect(() => {
    if (isModalActive) return;
    setCurrentPassword("");
    setNewPassword("");
    setRepeatNewPassword("");
    setPasswordError("");
    setOldPasswordError("");
  }, [isModalActive]);

  const handlePasswordChange = async () => {
    setPasswordError("");
    setOldPasswordError("");
    setIsLoading(true);

    if (!isButtonActive) {
      setPasswordError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError("Your new password cannot be the same as your current password");
      setIsLoading(false);
      return;
    }

    if (newPassword !== repeatNewPassword) {
      setPasswordError("New passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      await dispatch(changePassword({ currentPassword, newPassword, repeatNewPassword }));
    } catch (error) {
      console.error("Failed to change password", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ModalShell
      isOpen={isModalActive}
      onClose={toggleModal}
      title="Change password"
      size="sm"
      footer={
        <div className={styles.footerActions}>
          <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={!isButtonActive || isLoading}
            onClick={handlePasswordChange}
          >
            {isLoading && <span className={styles.spinner} aria-hidden="true" />}
            Change password
          </button>
        </div>
      }
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor="current-password">
          Current password
        </label>
        <PasswordInput
          id="current-password"
          value={currentPassword}
          onChange={setCurrentPassword}
          placeholder="Enter your current password"
        />
        {oldPasswordError && <span className={styles.error}>{oldPasswordError}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="new-password">
          Create new password
        </label>
        <PasswordInput
          id="new-password"
          value={newPassword}
          onChange={setNewPassword}
          placeholder="Enter new password"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="repeat-new-password">
          Repeat new password
        </label>
        <PasswordInput
          id="repeat-new-password"
          value={repeatNewPassword}
          onChange={setRepeatNewPassword}
          placeholder="Repeat your new password"
        />
      </div>

      {passwordError && <p className={styles.errorBanner}>{passwordError}</p>}
    </ModalShell>
  );
};

export default dynamic(() => Promise.resolve(React.memo(PasswordChange)), {
  ssr: false,
});
