"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./CoachModal.module.scss";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Logo from "../../../../public/images/logo/TFLogo.png";
import { AppDispatch, RootState } from "@/redux/store";
import { Copy, Copied, ArrowRight } from "../../(svg)/AllSvg";
import dynamic from "next/dynamic";
import PasswordChange from "./PasswordChangeModal/PasswordChange";
import { updateTrainerInfo } from "../../../redux/coach/coach.slice";
import ModalShell from "../ModalShell/ModalShell";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const CoachModal: React.FC<ProgramModalProps> = ({ isModalActive, toggleModal }) => {
  const dispatch = useAppDispatch();
  const coachData = useAppSelector((state: RootState) => state.coach.data);

  const [initialValues, setInitialValues] = useState({
    name: coachData?.profile?.fullname || "",
    email: coachData?.email || "",
    avatar: coachData?.avatar || Logo,
    avatarUrl: coachData?.avatar || Logo,
    copyValue: coachData?.code || "",
  });

  const [name, setName] = useState(initialValues.name);
  const [email, setEmail] = useState(initialValues.email);
  const [avatar, setAvatar] = useState<any>(initialValues.avatar);
  const [avatarUrl, setAvatarUrl] = useState<any>(initialValues.avatarUrl);
  const [copyValue, setCopyValue] = useState(initialValues.copyValue);
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const [isPasswordChangeActive, setIsPasswordChangeActive] = useState(false);

  useEffect(() => {
    setInitialValues({
      name: coachData?.profile?.fullname || "",
      email: coachData?.email || "",
      avatar: coachData?.avatar || Logo,
      avatarUrl: coachData?.avatar || Logo,
      copyValue: coachData?.code || "",
    });
  }, [coachData]);

  useEffect(() => {
    if (!isModalActive) {
      setName(initialValues.name);
      setEmail(initialValues.email);
      setAvatar(initialValues.avatar);
      setAvatarUrl(initialValues.avatarUrl);
      setCopyValue(initialValues.copyValue);
    }
  }, [isModalActive, initialValues]);

  const fileInputRef = React.createRef<HTMLInputElement>();

  const activateFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatar(file);
      setAvatarUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("fullname", name);
    if (avatar instanceof File) {
      formData.append("avatar", avatar);
    }

    await dispatch(updateTrainerInfo(formData));
    toggleModal();
    setIsLoading(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  useEffect(() => {
    setHasChanged(
      name !== initialValues.name ||
        email !== initialValues.email ||
        avatar !== initialValues.avatar
    );
  }, [name, email, avatar, initialValues]);

  const togglePasswordChange = () => {
    setIsPasswordChangeActive(!isPasswordChangeActive);
    toggleModal();
  };

  return (
    <>
      <ModalShell
        isOpen={isModalActive}
        onClose={toggleModal}
        title="Personal information"
        size="sm"
        footer={
          <div className={styles.footerActions}>
            <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
              Cancel
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              disabled={!hasChanged || isLoading}
              onClick={handleSave}
            >
              {isLoading && <span className={styles.spinner} aria-hidden="true" />}
              Save
            </button>
          </div>
        }
      >
        <div className={styles.avatarBox}>
          <Image className={styles.avatarImg} src={avatarUrl} alt="" width={80} height={80} />
          <button type="button" className={styles.avatarChange} onClick={activateFileInput}>
            Change photo
          </button>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: "none" }}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="coachName">
            Fullname
          </label>
          <input
            id="coachName"
            className={styles.input}
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="coachEmail">
            Email
          </label>
          <input
            id="coachEmail"
            className={styles.input}
            type="email"
            value={email}
            readOnly
            disabled
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="coachCode">
            Code
          </label>
          <div className={styles.copyContainer}>
            <input
              id="coachCode"
              className={styles.input}
              type="text"
              value={coachData?.code ?? ""}
              readOnly
              disabled
            />
            <button
              type="button"
              className={styles.copyButton}
              onClick={handleCopy}
              aria-label={isCopied ? "Copied" : "Copy code"}
            >
              {isCopied ? <Copied /> : <Copy />}
            </button>
          </div>
          <span className={styles.fieldHint}>Runners use this code to join your programs.</span>
        </div>

        <button type="button" className={styles.changePassword} onClick={togglePasswordChange}>
          <span>Change password</span>
          <ArrowRight />
        </button>
      </ModalShell>

      <PasswordChange
        isModalActive={isPasswordChangeActive}
        toggleModal={() => setIsPasswordChangeActive(false)}
      />
    </>
  );
};

export default dynamic(() => Promise.resolve(React.memo(CoachModal)), {
  ssr: false,
});
