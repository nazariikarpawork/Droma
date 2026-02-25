import React from 'react';
import { Delete, EditIcon } from "@/app/(svg)/AllSvg";
import styles from "./TrackPopUp.module.scss";

interface TrackPopUpProps {
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const TrackPopUp: React.FC<TrackPopUpProps> = ({ onEdit, onDelete, onClose }) => {
  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalContent}>
        <div className={styles.modalList}>
          <button className={styles.editBtn} onClick={onEdit}>
            <EditIcon /> Edit
          </button>
          <button className={styles.deleteBtn} onClick={onDelete}>
            <Delete /> <p>Delete</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackPopUp;
