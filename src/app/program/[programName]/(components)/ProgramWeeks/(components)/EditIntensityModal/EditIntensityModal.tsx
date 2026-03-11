import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import Image from "next/image";
import styles from "./EditIntensityModal.module.scss";
import { customStyles } from "@/app/(styles)/customStyles";
import { Checkbox, CustomSelect, Title } from "@/app/(components)";
import { useSelector } from "react-redux";

interface ProgramModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  sprintsRecommended: boolean;
  intensityId: string;
  intensityTitle: string;
}

interface IntensityOption {
  _id: string;
  title: string;
}

const EditIntensityModal: React.FC<ProgramModalProps> = ({
  isModalActive,
  toggleModal,
  sprintsRecommended,
  intensityId,
  intensityTitle,
  onIntensityChange,
  weekNumber,
  dayName,
}) => {
  const [selectedIntensity, setSelectedIntensity] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const [isSprintsRecommended, setIsSprintsRecommended] =useState(sprintsRecommended);
  const intensities = useSelector((state: any) => state.program.intensities);
  const [initialSprintsRecommended, setInitialSprintsRecommended] = useState();
  const [initialIntensityId, setInitialIntensityId] = useState();

  const options = intensities.map((intensity: IntensityOption) => ({
    value: intensity._id,
    label: intensity.title,
  }));

  useEffect(() => {
    setIsSprintsRecommended(sprintsRecommended);
    setInitialIntensityId(intensityId)
    setInitialSprintsRecommended(sprintsRecommended)

    if (intensityId && intensityTitle) {
      setSelectedIntensity({ value: intensityId, label: intensityTitle });
    }
  }, [sprintsRecommended, intensityId, intensityTitle, intensities]);

  const handleCheckboxChange = () =>
    setIsSprintsRecommended((prevState) => !prevState);

  const handleSelectChange = (selectedOption: { value: any; label: any }) => {
    if (selectedOption) {
      setSelectedIntensity({
        value: selectedOption.value,
        label: selectedOption.label,
      });
    } else {
      setSelectedIntensity(null);
    }
  };

  useEffect(() => {
    if (!isModalActive) {
      setSelectedIntensity({ value: intensityId, label: intensityTitle }); // Скидання вибраної інтенсивності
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
      // console.log(weekNumber, "weekNumber");
      // console.log(dayName, "dayName");
      onIntensityChange(
        weekNumber,
        dayName,
        selectedIntensity.value,
        selectedIntensity.label,
        isSprintsRecommended
      );
    }
    toggleModal();
  };

  console.log(initialIntensityId, 'initialIntensityId')
  console.log(initialSprintsRecommended, 'initialSprintsRecommended')
  console.log(selectedIntensity?.value, 'selectedIntensity')
  console.log(isSprintsRecommended, 'isSprintsRecommended')

  console.log(initialIntensityId === selectedIntensity?.value, '===')
  console.log(initialSprintsRecommended === isSprintsRecommended, '===')

  const isDisabled = initialIntensityId ===  selectedIntensity?.value 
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
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src="/images/close.svg" alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <Title black={true} text="Edit Intensity" />
          <form onSubmit={handleSubmit} className={styles.formikBox}>
            <div className={styles.sprintsBox} onClick={handleCheckboxChange}>
              <Checkbox
                id="sprints-recommended"
                checked={isSprintsRecommended}
                onChange={handleCheckboxChange}
                className={styles.checkbox}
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
              className={`${styles.submitButton} ${
                isDisabled ? styles.disabledAddButton : styles.activeAddButton
              }`}
            >
              Save
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default EditIntensityModal;
