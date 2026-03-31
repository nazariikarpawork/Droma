"use client";
import React, { useEffect, useState } from "react";
import styles from "./SetIntensityModal.module.scss";
import { Checkbox, CustomSelect } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import { useSelector } from "react-redux";

interface IntensityOption {
  _id: string;
  title: string;
}

type SelectOption = { value: string; label: string } | null;

interface SetIntensityModalProps {
  isModalActive: boolean;
  toggleModal: () => void;
  sprintsRecommended: boolean;
  intensityId: string;
  weekNumber: number;
  dayName: string;
  onIntensityChange: (
    weekNumber: number,
    dayName: string,
    intensityId: string | null,
    intensityTitle: string | null,
    sprintsRecommended: boolean
  ) => void;
}

const SetIntensityModal: React.FC<SetIntensityModalProps> = ({
  isModalActive,
  toggleModal,
  sprintsRecommended,
  intensityId,
  onIntensityChange,
  weekNumber,
  dayName,
}) => {
  const [isSprintsRecommended, setIsSprintsRecommended] = useState(sprintsRecommended);
  const [selectedIntensity, setSelectedIntensity] = useState<SelectOption>(null);
  const intensities = useSelector((state: any) => state.program.intensities);

  const [initialSprintsRecommended, setInitialSprintsRecommended] =
    useState(sprintsRecommended);
  const [initialIntensityId, setInitialIntensityId] = useState<string | null>(intensityId);

  const options = intensities.map((intensity: IntensityOption) => ({
    value: intensity._id,
    label: intensity.title,
  }));

  useEffect(() => {
    setIsSprintsRecommended(sprintsRecommended);
    setInitialSprintsRecommended(sprintsRecommended);
    const currentIntensity = options.find(
      (option: { value: string }) => option.value === intensityId
    );
    setSelectedIntensity(currentIntensity || null);
    setInitialIntensityId(intensityId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sprintsRecommended, intensityId, intensities]);

  useEffect(() => {
    if (!isModalActive) {
      setSelectedIntensity(null);
      setIsSprintsRecommended(sprintsRecommended);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalActive]);

  const close = () => {
    setSelectedIntensity(null);
    toggleModal();
  };

  const handleSubmit = () => {
    onIntensityChange(
      weekNumber,
      dayName,
      selectedIntensity?.value ?? null,
      selectedIntensity?.label ?? null,
      isSprintsRecommended
    );
    close();
  };

  // Compare the selected option's id, not the option object — the previous version
  // compared a string against an object, so the Save button was never disabled.
  const isDisabled =
    initialIntensityId === (selectedIntensity?.value ?? null) &&
    initialSprintsRecommended === isSprintsRecommended;

  return (
    <ModalShell
      isOpen={isModalActive}
      onClose={close}
      title="Set intensity"
      subtitle={`${dayName} · week ${weekNumber}`}
      size="sm"
      footer={
        <div className={styles.footerActions}>
          <button type="button" className={styles.secondaryButton} onClick={close}>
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
      <label className={styles.sprintsBox} htmlFor="sprints-recommended">
        <Checkbox
          id="sprints-recommended"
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
          onChange={(option: any) => setSelectedIntensity(option ?? null)}
          value={selectedIntensity}
          noOptionText="No intensity was found"
          placeholder="Select Intensity"
          sort={false}
        />
      </div>
    </ModalShell>
  );
};

export default SetIntensityModal;
