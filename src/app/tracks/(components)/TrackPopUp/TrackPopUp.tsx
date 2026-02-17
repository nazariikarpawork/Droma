import { Delete, EditIcon } from "@/app/(svg)/AllSvg";
import styles from "./TrackPopUp.module.scss";

const TrackPopUp = ({ onEdit, onDelete, onClose }) => {
  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalList}>
          <button className={styles.editBtn} onClick={onEdit}>
            <EditIcon /> Edit
          </button>
            <button className={styles.deleteBtn} onClick={onDelete}>
              <Delete /> Delete
            </button>
        </div>
      </div>
    </div>
  );
};

export default TrackPopUp;
