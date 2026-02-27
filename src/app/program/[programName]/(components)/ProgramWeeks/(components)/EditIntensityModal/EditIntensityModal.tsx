"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import CloseIcon from "../../../../../../../../public/images/close.svg";
import Image from "next/image";
import styles from "./EditIntensityModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Title } from "@/app/(components)";
import Checkbox from "@/app/(components)/Checkbox/CheckBox";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
}

const EditIntensityModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
}) => {
  const [isSprintsRecommended, setIsSprintsRecommended] = useState(false);
  const [intensity, setIntensity] = useState('Aerobic');

  const handleCheckboxChange = () => {
    setIsSprintsRecommended(!isSprintsRecommended);
  };

  const handleSelectChange = (event) => {
    setIntensity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ isSprintsRecommended, intensity });
  };
  return (
    <>
      <Modal
      isOpen={isModalActive}
      onRequestClose={toggleModal}
      contentLabel="Set Intensity Modal"
      style={customStyles}
      bodyOpenClassName={styles.bodyOpen}
      ariaHideApp={false}
    >
      <div className={styles.modalContainer}>
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <Title text="Edit Intensity" className={styles.modalTitle} />
          <form onSubmit={handleSubmit} className={styles.formikBox}>
            <Checkbox
              id="sprints-recommended"
              checked={isSprintsRecommended}
              onChange={handleCheckboxChange}
              label="Sprints recommended"
              className={styles.checkbox}
            />
            <label htmlFor="intensity" className={styles.inputTitle}>Intensity</label>
            <select
              id="intensity"
              className={styles.textField}
              value={intensity}
              onChange={handleSelectChange}
            >
              <option value="">Select Intensity</option>
              <option value="Aerobic">Aerobic</option>
              <option value="Anaerobic">Anaerobic</option>
              <option value="High Intensity">High Intensity</option>
            </select>
            <button type="submit" className={styles.submitButton}>
              Save
            </button>
          </form>
        </div>
      </div>
    </Modal>

    </>
  );
};

export default EditIntensityModal
