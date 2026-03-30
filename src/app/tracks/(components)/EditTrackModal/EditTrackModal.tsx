import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import styles from "./EditTrackModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import Image from "next/image";
import { Form, Formik } from "formik";
import { Title, CustomSelect } from "@/app/(components)";
import { customStyles } from "@/app/(styles)/customStyles";
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";
import {
  fetchDistanceId,
  fetchIntensityId,
  fetchPaceId,
  updateAudioTrack,
} from "@/redux/audio/audio.slice";
import { useDispatch } from "react-redux";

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
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);
  const [selectedPace, setSelectedPace] = useState(null);
  const [selectedIntensity, setSelectedIntensity] = useState(null);
  const [selectedDistance, setSelectedDistance] = useState(null);
  const [selectedIncline, setSelectedIncline] = useState(null);
  const [selectedCadence, setSelectedCadence] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchPaceId()).then((response) => {
        const newPaceOptions = response.payload.map((option) => ({
          value: option._id,
          label: option.title,
        }));
        setPaceOptions(newPaceOptions);
        setSelectedPace(
          newPaceOptions.find((option) => option.label === initialPace) || null
        );
      });
      dispatch(fetchIntensityId()).then((response) => {
        const newIntensityOptions = response.payload.map((option) => ({
          value: option._id,
          label: option.title,
        }));
        setIntensityOptions(newIntensityOptions);
        setSelectedIntensity(
          newIntensityOptions.find(
            (option) => option.label === initialIntensity
          ) || null
        );
      });
      dispatch(fetchDistanceId()).then((response) => {
        const newDistanceOptions = response.payload.map((option) => ({
          value: option._id,
          label: option.title,
        }));
        setDistanceOptions(newDistanceOptions);
        setSelectedDistance(
          newDistanceOptions.find(
            (option) => option.label === initialDistance
          ) || null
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
  }, [isOpen, dispatch, initialPace, initialIntensity, initialDistance, initialIncline, initialCadence]);

  const handleSubmit = (values) => {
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

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={toggleModal}
      contentLabel="Track Modal"
      style={customStyles}
      ariaHideApp={false}
    >
      <div className={styles.modalBox}>
        <button onClick={toggleModal} className={styles.closeIcon}>
          <Image src={CloseIcon} alt="Close" width={24} height={24} />
        </button>
        <div className={styles.modalContent}>
          <div style={{ textAlign: "center" }}>
            <Title black={true} text="Edit Audio Track" />
          </div>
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
              <Form className={styles.formikBox}>
                <div className={styles.gridContainer}>
                  <h3 className={styles.sectionTitle}>Workout Parameters</h3>
                  
                  <div className={styles.inputGroup}>
                    <label htmlFor="programPace" className={styles.inputTitle}>Pace</label>
                    <CustomSelect
                      options={paceOptions}
                      onChange={(option) => {
                        setFieldValue("pace_id", option ? option.value : "");
                        setSelectedPace(option);
                      }}
                      value={selectedPace}
                      noOptionText="No pace found"
                      placeholder="Select Pace"
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programIntensity" className={styles.inputTitle}>Intensity</label>
                    <CustomSelect
                      options={intensityOptions}
                      onChange={(option) => {
                        setFieldValue("intensity_id", option ? option.value : "");
                        setSelectedIntensity(option);
                      }}
                      value={selectedIntensity}
                      noOptionText="No intensity found"
                      placeholder="Select Intensity"
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programDistance" className={styles.inputTitle}>Distance</label>
                    <CustomSelect
                      options={distanceOptions}
                      onChange={(option) => {
                        setFieldValue("distance_id", option ? option.value : "");
                        setSelectedDistance(option);
                      }}
                      value={selectedDistance}
                      noOptionText="No distance found"
                      placeholder="Select Distance"
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programIncline" className={styles.inputTitle}>Incline / Decline</label>
                    <CustomSelect
                      options={inclineOptions}
                      onChange={(option) => {
                        setFieldValue("incline", option ? option.value : "");
                        setSelectedIncline(option);
                      }}
                      value={selectedIncline}
                      noOptionText="No incline found"
                      placeholder="Select Incline"
                    />
                  </div>

                  <h3 className={styles.sectionTitle}>Specific Cues & Sequencing</h3>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programCadence" className={styles.inputTitle}>Cadence Check</label>
                    <CustomSelect
                      options={cadenceOptions}
                      onChange={(option) => {
                        setFieldValue("cadence", option ? option.value : "");
                        setSelectedCadence(option);
                      }}
                      value={selectedCadence}
                      noOptionText="No cadence found"
                      placeholder="Select Cadence"
                    />
                  </div>

                  {/* Intervals intentionally hidden per product request (Caitlin) — ignored for now */}

                  <div className={styles.inputGroup}>
                    <label htmlFor="partNumber" className={styles.inputTitle}>Part Number</label>
                    <input
                      type="number"
                      id="partNumber"
                      name="part_number"
                      placeholder="e.g. 1"
                      className={styles.inputField}
                      value={values.part_number}
                      onChange={(e) => setFieldValue("part_number", e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.fullWidth}>
                  <div className={styles.buttonsBox}>
                    <button
                      type="button"
                      className={styles.cancelButton}
                      disabled={isSubmitting}
                      onClick={toggleModal}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className={styles.submitButton}
                      disabled={isSubmitting}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default EditTrackModal;
