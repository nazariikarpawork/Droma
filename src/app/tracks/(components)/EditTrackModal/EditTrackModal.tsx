"use client";
import React, { useEffect, useState } from "react";
import styles from "./EditTrackModal.module.scss";
import { Form, Formik } from "formik";
import { CustomSelect } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";
import {
  fetchDistanceId,
  fetchIntensityId,
  fetchPaceId,
  updateAudioTrack,
} from "@/redux/audio/audio.slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";

interface EditTrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
  trackId: string;
  initialPace?: string;
  initialIntensity?: string;
  initialDistance?: string;
  initialIncline?: string;
  initialCadence?: string;
  initialPartNumber?: number;
  onUpdate: (trackId: string, updatedData: any) => void;
}

const FORM_ID = "editAudioTrackForm";

type Option = { value: string; label: string } | null;

const EditTrackModal: React.FC<EditTrackModalProps> = ({
  isOpen,
  toggleModal,
  trackId,
  initialPace,
  initialIntensity,
  initialDistance,
  initialIncline,
  initialCadence,
  initialPartNumber,
  onUpdate,
}) => {
  const [paceOptions, setPaceOptions] = useState<any[]>([]);
  const [intensityOptions, setIntensityOptions] = useState<any[]>([]);
  const [distanceOptions, setDistanceOptions] = useState<any[]>([]);
  const [selectedPace, setSelectedPace] = useState<Option>(null);
  const [selectedIntensity, setSelectedIntensity] = useState<Option>(null);
  const [selectedDistance, setSelectedDistance] = useState<Option>(null);
  const [selectedIncline, setSelectedIncline] = useState<Option>(null);
  const [selectedCadence, setSelectedCadence] = useState<Option>(null);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchPaceId()).then((response: any) => {
        const newPaceOptions = response.payload.map((option: any) => ({
          value: option._id,
          label: option.title,
        }));
        setPaceOptions(newPaceOptions);
        setSelectedPace(
          newPaceOptions.find((option: any) => option.label === initialPace) || null
        );
      });
      dispatch(fetchIntensityId()).then((response: any) => {
        const newIntensityOptions = response.payload.map((option: any) => ({
          value: option._id,
          label: option.title,
        }));
        setIntensityOptions(newIntensityOptions);
        setSelectedIntensity(
          newIntensityOptions.find((option: any) => option.label === initialIntensity) || null
        );
      });
      dispatch(fetchDistanceId()).then((response: any) => {
        const newDistanceOptions = response.payload.map((option: any) => ({
          value: option._id,
          label: option.title,
        }));
        setDistanceOptions(newDistanceOptions);
        setSelectedDistance(
          newDistanceOptions.find((option: any) => option.label === initialDistance) || null
        );
      });

      // Backend stores the option *value* (e.g. "incline"), so match by value, not label.
      setSelectedIncline(
        inclineOptions.find((option) => option.value === initialIncline) || null
      );
      setSelectedCadence(
        cadenceOptions.find((option) => option.value === initialCadence) || null
      );
    }
  }, [
    isOpen,
    dispatch,
    initialPace,
    initialIntensity,
    initialDistance,
    initialIncline,
    initialCadence,
  ]);

  const handleSubmit = (values: any) => {
    const updatedTrackData = {
      pace_id: selectedPace ? selectedPace.value : "",
      paceTitle: selectedPace ? selectedPace.label : "",
      intensity_id: selectedIntensity ? selectedIntensity.value : "",
      intensityTitle: selectedIntensity ? selectedIntensity.label : "",
      distance_id: selectedDistance ? selectedDistance.value : "",
      distanceTitle: selectedDistance ? selectedDistance.label : "",
      incline: selectedIncline ? selectedIncline.value : "",
      inclineTitle: selectedIncline ? selectedIncline.label : "",
      cadence: selectedCadence ? selectedCadence.value : "",
      cadenceTitle: selectedCadence ? selectedCadence.label : "",
      part_number: values.part_number,
    };

    dispatch(updateAudioTrack({ ...values, id: trackId }))
      .then(() => {
        onUpdate(trackId, updatedTrackData);
      })
      .catch((error: any) => {
        console.error("Update failed:", error);
      })
      .finally(() => {
        toggleModal();
      });
  };

  // Mirrors the upload modal: without one of these the app can never pick the track.
  const hasTrigger = (values: any) =>
    Boolean(values.distance_id || values.incline || values.cadence || values.pace_id);

  return (
    <Formik
      enableReinitialize
      initialValues={{
        pace_id: selectedPace?.value || "",
        intensity_id: selectedIntensity?.value || "",
        distance_id: selectedDistance?.value || "",
        incline: selectedIncline?.value || "",
        cadence: selectedCadence?.value || "",
        part_number: initialPartNumber || "",
      }}
      onSubmit={(values, { setSubmitting }) => {
        handleSubmit(values);
        setSubmitting(false);
      }}
    >
      {({ setFieldValue, values, isSubmitting }) => (
        <ModalShell
          isOpen={isOpen}
          onClose={toggleModal}
          title="Edit audio track"
          subtitle="Tag the track so the app knows when to play it during a run."
          size="lg"
          footer={
            <div className={styles.footer}>
              {!hasTrigger(values) && (
                <p className={styles.footerWarning}>
                  This track has no Distance, Incline, Cadence or Pace, so it will never play
                  during a run. Add at least one.
                </p>
              )}
              <div className={styles.footerActions}>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  disabled={isSubmitting}
                  onClick={toggleModal}
                >
                  Cancel
                </button>
                {/* Lives outside <Form>, so it submits via the form's id. */}
                <button
                  type="submit"
                  form={FORM_ID}
                  className={styles.primaryButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting && <span className={styles.spinner} aria-hidden="true" />}
                  Save
                </button>
              </div>
            </div>
          }
        >
          <Form id={FORM_ID} className={styles.form}>
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>When should this play?</h3>
              <p className={styles.sectionHint}>
                Distance sets the run phase. Incline, Cadence and Pace fire on a live GPS
                trigger. At least one is required.
              </p>

              <div className={styles.grid}>
                <div className={styles.field}>
                  <label className={styles.label}>Distance (phase)</label>
                  <CustomSelect
                    options={distanceOptions}
                    onChange={(option: any) => {
                      setFieldValue("distance_id", option ? option.value : "");
                      setSelectedDistance(option);
                    }}
                    value={selectedDistance}
                    noOptionText="No distance found"
                    placeholder="Select Distance"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Incline / Decline</label>
                  <CustomSelect
                    options={inclineOptions}
                    onChange={(option: any) => {
                      setFieldValue("incline", option ? option.value : "");
                      setSelectedIncline(option);
                    }}
                    value={selectedIncline}
                    noOptionText="No incline found"
                    placeholder="Select Incline"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Cadence check</label>
                  <CustomSelect
                    options={cadenceOptions}
                    onChange={(option: any) => {
                      setFieldValue("cadence", option ? option.value : "");
                      setSelectedCadence(option);
                    }}
                    value={selectedCadence}
                    noOptionText="No cadence found"
                    placeholder="Select Cadence"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Pace</label>
                  <CustomSelect
                    options={paceOptions}
                    onChange={(option: any) => {
                      setFieldValue("pace_id", option ? option.value : "");
                      setSelectedPace(option);
                    }}
                    value={selectedPace}
                    noOptionText="No pace found"
                    placeholder="Select Pace"
                  />
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Optional</h3>

              <div className={styles.grid}>
                <div className={styles.field}>
                  <label className={styles.label}>Intensity</label>
                  <CustomSelect
                    options={intensityOptions}
                    onChange={(option: any) => {
                      setFieldValue("intensity_id", option ? option.value : "");
                      setSelectedIntensity(option);
                    }}
                    value={selectedIntensity}
                    noOptionText="No intensity found"
                    placeholder="Select Intensity"
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="partNumber">
                    Part number
                  </label>
                  <input
                    type="number"
                    id="partNumber"
                    name="part_number"
                    placeholder="e.g. 1"
                    className={styles.input}
                    value={values.part_number}
                    onChange={(event) => setFieldValue("part_number", event.target.value)}
                  />
                  <span className={styles.fieldHint}>
                    Orders multi-part sequences on the same trigger.
                  </span>
                </div>
              </div>
            </div>
          </Form>
        </ModalShell>
      )}
    </Formik>
  );
};

export default EditTrackModal;
