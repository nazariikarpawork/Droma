import React from 'react';
import styles from "./InfoPopUp.module.scss";
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";

interface InfoPopUpProps {
  pace: string;
  intensity: string;
  distance: string;
  incline?: string;
  cadence?: string;
  partNumber?: number;
  onClose: () => void;
  lastElements?: boolean;
}

const labelFor = (
  options: { value: string; label: string }[],
  value?: string
) => options.find((option) => option.value === value)?.label || value;

const InfoPopUp: React.FC<InfoPopUpProps> = ({
  pace,
  intensity,
  distance,
  incline,
  cadence,
  partNumber,
  onClose,
  lastElements = false,
}) => {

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
          {incline && (
            <div className={styles.modalItem}>
              <h4 className={styles.modalTitle}>Incline / Decline</h4>
              <p className={styles.modalValue}>{labelFor(inclineOptions, incline)}</p>
            </div>
          )}
          {cadence && (
            <div className={styles.modalItem}>
              <h4 className={styles.modalTitle}>Cadence Check</h4>
              <p className={styles.modalValue}>{labelFor(cadenceOptions, cadence)}</p>
            </div>
          )}
          {partNumber != null && (
            <div className={styles.modalItem}>
              <h4 className={styles.modalTitle}>Part Number</h4>
              <p className={styles.modalValue}>{partNumber}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoPopUp;
