"use client";
import React from "react";
import styles from "./DeleteCollectionModal.module.scss";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";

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
  <ModalShell
    isOpen={isOpen}
    onClose={onCancel}
    title="Delete collection?"
    size="sm"
    footer={
      <div className={styles.actions}>
        <button type="button" className={styles.secondaryButton} onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className={styles.dangerButton} onClick={onConfirm}>
          Delete
        </button>
      </div>
    }
  >
    <p className={styles.text}>
      <strong className={styles.name}>{title}</strong> will be removed and runners will no longer
      see it in the app.
    </p>
    <p className={styles.hint}>The audio tracks themselves stay in your library.</p>
  </ModalShell>
);

export default DeleteCollectionModal;
