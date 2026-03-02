import React from 'react';
import styles from "./InfoPopUp.module.scss";

interface InfoPopUpProps {
  pace: string;
  intensity: string;
  distance: string;
  onClose: () => void;
  lastElements?: boolean; 
}

const InfoPopUp: React.FC<InfoPopUpProps> = ({ pace, intensity, distance, onClose, lastElements = false  }) => {
  console.log(lastElements, 'lastElement')
  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={`${styles.modalContent} ${lastElements ? styles.lastElement : ''}`}>
        <div className={styles.modalList}>
          <div className={styles.modalItem}>
            <h4 className={styles.modalTitle}>Pace</h4>
            <p className={styles.modalValue}>{pace}</p>
          </div>
          <div className={styles.modalItem}>
            <h4 className={styles.modalTitle}>Intensity</h4>
            <p className={styles.modalValue}>{intensity}</p>
          </div>
          <div className={styles.modalItem}>
            <h4 className={styles.modalTitle}>Distance</h4>
            <p className={styles.modalValue}>{distance}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPopUp;
