"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./CoachModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { useDispatch, useSelector } from "react-redux";
import Logo from '../../../../public/images/logo/TFLogo.png'
import { RootState } from "@/redux/store";
import { Copy, Copied, ArrowRight } from "../../(svg)/AllSvg";
import dynamic from "next/dynamic";
import PasswordChange from "./PasswordChangeModal/PasswordChange";
import { updateTrainerInfo } from "../../../redux/coach/coach.slice";
import ButtonWithLoader from "../ButtonWithLoader/ButtonWithLoader";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const CoachModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
}) => {
  const dispatch = useDispatch();
  const coachData = useSelector((state: RootState) => state.coach.data);

  // State to hold the initial values
  const [initialValues, setInitialValues] = useState({
    name: coachData?.profile?.fullname || "",
    email: coachData?.email || "",
    avatar: coachData?.avatar || Logo,
    avatarUrl: coachData?.avatar || Logo,
    copyValue: coachData?.code || "",
  });

  // States to manage input fields
  const [name, setName] = useState(initialValues.name);
  const [email, setEmail] = useState(initialValues.email);
  const [avatar, setAvatar] = useState(initialValues.avatar);
  const [avatarUrl, setAvatarUrl] = useState(initialValues.avatarUrl);
  const [copyValue, setCopyValue] = useState(initialValues.copyValue);
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const [isPasswordChangeActive, setIsPasswordChangeActive] = useState(false);

  useEffect(() => {
    // Update initial values whenever the coachData changes
    setInitialValues({
      name: coachData?.profile?.fullname || "",
      email: coachData?.email || "",
      avatar: coachData?.avatar || Logo,
      avatarUrl: coachData?.avatar || Logo,
      copyValue: coachData?.code || "",
    });
  }, [coachData]);

  useEffect(() => {
    // Reset to initial values when modal closes
    if (!isModalActive) {
      setName(initialValues.name);
      setEmail(initialValues.email);
      setAvatar(initialValues.avatar);
      setAvatarUrl(initialValues.avatarUrl);
      setCopyValue(initialValues.copyValue);
    }
  }, [isModalActive, initialValues]);

  // Handlers for input changes
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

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

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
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
          <h2 className={styles.title}>Personal information</h2>

          <div className={styles.avatarBox}>
            <div className={styles.avatarImgBox}>
              <Image
                className={styles.avatarImg}
                src={avatarUrl}
                alt="Avatar"
                width="80"
                height="80"
              />
            </div>

            <div className={styles.avatarChange} onClick={activateFileInput}>
              <p>Change photo</p>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleAvatarChange}
                style={{ display: "none" }}
              />
            </div>
          </div>
          <div className={styles.coachItem}>
            <label className={styles.inputTitle}>Fullname</label>
            <input
              className={styles.nameInput}
              type="text"
              value={name}
              onChange={handleNameChange}
              placeholder="Change Name"
            />
          </div>
          <div className={styles.coachItem}>
            <label className={styles.inputTitle}>Email</label>
            <input
              className={styles.emailInput}
              type="email"
              value={email}
              readOnly={true}
              onChange={handleEmailChange}
              placeholder="Change Email"
              disabled={true}
            />
          </div>
          <div className={styles.coachItem}>
            <label className={styles.inputTitle}>Code</label>
            <div className={styles.copyContainer}>
              <input
                className={styles.copyInput}
                type="text"
                value={coachData?.code}
                readOnly
                disabled={true}
              />
              <button className={styles.copyButton} onClick={handleCopy}>
                {isCopied ? <Copied /> : <Copy />}
              </button>
            </div>
          </div>
          <div className={styles.changePassword} onClick={togglePasswordChange}>
            Change Password <ArrowRight />
          </div>
          {/* <button
            className={`${styles.submitBtn} ${hasChanged ? styles.active : ""}`}
            type="submit"
            disabled={!hasChanged}
            onClick={handleSave}
          >
            Save
          </button> */}
          <div
            className={`${styles.submitBtn} ${hasChanged ? styles.active : ""}`}
          >
            <ButtonWithLoader
              isLoading={isLoading}
              disabled={!hasChanged || isLoading}
              onClick={handleSave}
              zeroMargins={true}
            >
              Save
            </ButtonWithLoader>
          </div>
        </div>
      </Modal>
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
