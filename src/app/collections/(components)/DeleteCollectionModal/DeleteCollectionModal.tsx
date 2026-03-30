"use client";
import React from "react";
import Modal from "react-modal";
import styles from "./DeleteCollectionModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Title } from "@/app/(components)";

interface DeleteCollectionModalProps {
  isOpen: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteCollectionModal: React.FC<DeleteCollectionModalProps> = ({
  isOpen,
  title,
  onCancel,
  onConfirm,
}) => (
  <Modal
    isOpen={isOpen}
    onRequestClose={onCancel}
    contentLabel="Delete Collection"
    style={customStyles}
    ariaHideApp={false}
  >
    <div className={styles.modalContent}>
      <Title black text="Delete collection?" />
      <p className={styles.text}>
        &ldquo;{title}&rdquo; will be removed. The audio tracks themselves stay in your library.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.cancelButton} onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className={styles.confirmButton} onClick={onConfirm}>
          Delete
        </button>
      </div>
    </div>
  </Modal>
);

export default DeleteCollectionModal;
