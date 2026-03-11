import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import Image from "next/image";
import styles from "./SetIntensityModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Checkbox, CustomSelect, Title } from "@/app/(components)";
import { useSelector } from "react-redux";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  sprintsRecommended: boolean;
  intensityId: string;
}

interface IntensityOption {
  _id: string;
  title: string;
}

const SetIntensityModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
  sprintsRecommended,
  intensityId,
  onIntensityChange,
  weekNumber,
  dayName,
}) => {
  const [isSprintsRecommended, setIsSprintsRecommended] = useState(sprintsRecommended);
  const [selectedIntensity, setSelectedIntensity] = useState<IntensityOption | null>(null);
  const intensities = useSelector((state: any) => state.program.intensities);

  const [initialSprintsRecommended, setInitialSprintsRecommended] = useState(sprintsRecommended);
  const [initialIntensityId, setInitialIntensityId] = useState(intensityId);


  const options = intensities.map((intensity: IntensityOption) => ({
    value: intensity._id,
    label: intensity.title,
  }));

  useEffect(() => {
    setIsSprintsRecommended(sprintsRecommended);
    setInitialSprintsRecommended(sprintsRecommended);
    const currentIntensity = options.find(
      (option) => option.value === intensityId
    );
    setSelectedIntensity(currentIntensity || null);
    setInitialIntensityId(intensityId);
  }, [sprintsRecommended, intensityId, intensities]);

  const handleCheckboxChange = () => setIsSprintsRecommended((prevState) => !prevState);

  const handleSelectChange = (selectedOption) => {
    setSelectedIntensity(selectedOption);
  };

  const clearStates = () => {
    setSelectedIntensity(null);
  };
  const clearStatesAndToggleModal = () => {
    clearStates();
    toggleModal();
  };

  useEffect(() => {
    if (!isModalActive) {
      setSelectedIntensity(); // Скидання вибраної інтенсивності
      setIsSprintsRecommended(sprintsRecommended); // Скидання до початкового стану рекомендації спринтів
    }
  }, [isModalActive]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedIntensity) {
      console.log({
        isSprintsRecommended,
        intensityId: selectedIntensity.value,
        intensityTitle: selectedIntensity.label,
      });
    }

    if (selectedIntensity && onIntensityChange) {
      console.log(weekNumber, "weekNumber");
      console.log(dayName, "dayName");
      onIntensityChange(
        weekNumber,
        dayName,
        selectedIntensity.value,
        selectedIntensity.label,
        isSprintsRecommended
      );
    }

    if (selectedIntensity == null && onIntensityChange) {
      console.log(weekNumber, "weekNumber");
      console.log(dayName, "dayName");
      onIntensityChange(weekNumber, dayName, null, null, isSprintsRecommended);
    }

    clearStatesAndToggleModal();
  };


  // console.log(initialIntensityId, 'initialIntensityId')
  // console.log(initialSprintsRecommended, 'initialSprintsRecommended')
  // console.log(selectedIntensity, 'selectedIntensity')
  // console.log(isSprintsRecommended, 'isSprintsRecommended')

  // console.log(initialIntensityId === (selectedIntensity ? selectedIntensity : null) , '===')
  // console.log(initialSprintsRecommended === isSprintsRecommended, '===')

  const isDisabled = initialIntensityId === (selectedIntensity ? selectedIntensity : null) 
  && 
  initialSprintsRecommended === isSprintsRecommended;

  return (
    <Modal
      isOpen={isModalActive}
      onRequestClose={toggleModal}
      contentLabel="Set Intensity Modal"
      style={customStyles}
      bodyOpenClassName={styles.bodyOpen}
      ariaHideApp={false}
    >
      <div className={styles.modalContainer}>
        <button
          onClick={clearStatesAndToggleModal}
          className={styles.closeIcon}
        >
          <Image src="/images/close.svg" alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <Title black={true} text="Set Intensity" />
          <form onSubmit={handleSubmit} className={styles.formikBox}>
            <div className={styles.sprintsBox} onClick={handleCheckboxChange}>
              <Checkbox
                id="sprints-recommended"
                checked={isSprintsRecommended}
                onChange={handleCheckboxChange}
                className={styles.checkbox}
                style={undefined}
              />
              <p className={styles.sptintsText}>Sprints recommended</p>
            </div>
            <label htmlFor="intensity" className={styles.inputTitle}>
              Intensity
            </label>
            <CustomSelect
              options={options}
              onChange={handleSelectChange}
              value={selectedIntensity}
              noOptionText="No intensity was found"
              placeholder="Select Intensity"
              sort={false}
            />
              <button
              disabled={isDisabled}
          type="submit"
          className={`${styles.submitButton} ${isDisabled ? styles.disabledAddButton : styles.activeAddButton}`}
        >
          Save
        </button>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default SetIntensityModal;
