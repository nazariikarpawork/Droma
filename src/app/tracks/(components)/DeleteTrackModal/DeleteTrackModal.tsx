"use client";
import React, { useState } from "react";
import Image from "next/image";
import styles from "./DeleteTrackModal.module.scss";
import Modal from "react-modal";
import CloseIcon from "../../../../../public/images/close.svg";
import { customStyles } from "@/app/(styles)/customStyles";
import { useDispatch } from "react-redux";
import { fetchAllAudioTracks } from "@/redux/audio/audio.slice";

interface DeleteTrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
  trackId: string;
  onDelete: () => void;
}

const DeleteTrackModal: React.FC<DeleteTrackModalProps> = ({
  isOpen,
  toggleModal,
  trackId,
  onDelete,
}) => {

  const dispatch = useDispatch();

  const handleDelete = () => {
    if (trackId) {
      onDelete(trackId);
      toggleModal();
      dispatch(fetchAllAudioTracks());
    }
  };
  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={toggleModal}
        contentLabel="Track Modal"
        style={customStyles}
        ariaHideApp={false}
      >
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalBody}>
          <div className={styles.modalContent}>
            <div style={{ textAlign: "center", marginLeft: "20px" }}>
              <h2 className={styles.title}>Delete Audio Track</h2>
            </div>
            <p className={styles.text}>
              Are you sure you want to delete this autio track?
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

export default DeleteTrackModal;
