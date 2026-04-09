"use client";
import React, { useEffect, useState } from "react";
import styles from "./EditIntensityModal.module.scss";
import { Checkbox, CustomSelect } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import { useAppSelector } from "@/redux/hooks";
import type { IntensityChangeHandler } from "../../ProgramWeeks";

interface IntensityOption {
  _id: string;
  title: string;
}

type SelectOption = { value: string; label: string } | null;

interface EditIntensityModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  sprintsRecommended: boolean;
  intensityId?: string | null;
  intensityTitle?: string | null;
  // Null until a day has been picked, which happens before the modal can open.
  weekNumber: number | null;
  dayName: string;
  onIntensityChange: IntensityChangeHandler;
}

const EditIntensityModal: React.FC<EditIntensityModalProps> = ({
  isModalActive,
  toggleModal,
  sprintsRecommended,
  intensityId,
  intensityTitle,
  onIntensityChange,
  weekNumber,
  dayName,
}) => {
  const [selectedIntensity, setSelectedIntensity] = useState<SelectOption>(null);
  const [isSprintsRecommended, setIsSprintsRecommended] = useState(sprintsRecommended);
  const intensities = useAppSelector((state) => state.program.intensities);

  const [initialSprintsRecommended, setInitialSprintsRecommended] =
    useState(sprintsRecommended);
  const [initialIntensityId, setInitialIntensityId] = useState<
    string | null | undefined
  >(intensityId);

  const options = intensities.map((intensity: IntensityOption) => ({
    value: intensity._id,
    label: intensity.title,
  }));

  useEffect(() => {
    setIsSprintsRecommended(sprintsRecommended);
    setInitialIntensityId(intensityId);
    setInitialSprintsRecommended(sprintsRecommended);

    if (intensityId && intensityTitle) {
      setSelectedIntensity({ value: intensityId, label: intensityTitle });
    }
  }, [sprintsRecommended, intensityId, intensityTitle, intensities]);

  // Reopening should show the saved values, not the abandoned edit.
  useEffect(() => {
    if (!isModalActive) {
      setSelectedIntensity(
        intensityId && intensityTitle ? { value: intensityId, label: intensityTitle } : null
      );
      setIsSprintsRecommended(sprintsRecommended);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalActive]);

  const handleSubmit = () => {
    if (weekNumber === null) {
      return;
    }
    onIntensityChange(
      weekNumber,
      dayName,
      selectedIntensity?.value ?? null,
      selectedIntensity?.label ?? null,
      isSprintsRecommended
    );
    toggleModal();
  };

  const isDisabled =
    // Days added this session have no intensity yet: undefined, not null.
    (initialIntensityId ?? null) === (selectedIntensity?.value ?? null) &&
    initialSprintsRecommended === isSprintsRecommended;

  return (
    <ModalShell
      isOpen={isModalActive}
      onClose={toggleModal}
      title="Edit intensity"
      subtitle={`${dayName} · week ${weekNumber}`}
      size="sm"
      footer={
        <div className={styles.footerActions}>
          <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={isDisabled}
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
      }
    >
      {/* A label forwards the click to the input. The previous wrapper had its own
          onClick alongside the checkbox's onChange, so clicking the box toggled
          twice and appeared to do nothing. */}
      <label className={styles.sprintsBox} htmlFor="sprints-recommended-edit">
        <Checkbox
          id="sprints-recommended-edit"
          checked={isSprintsRecommended}
          onChange={() => setIsSprintsRecommended((prev) => !prev)}
        />
        <span className={styles.sprintsText}>Sprints recommended</span>
      </label>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="intensity">
          Intensity
        </label>
        <CustomSelect
          options={options}
          onChange={(option) => setSelectedIntensity(option ?? null)}
          value={selectedIntensity}
          noOptionText="No intensity was found"
          placeholder="Select Intensity"
          sort={false}
        />
      </div>
    </ModalShell>
  );
};

export default EditIntensityModal;
