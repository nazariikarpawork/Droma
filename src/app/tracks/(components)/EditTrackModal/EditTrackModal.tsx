import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import styles from "./EditTrackModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import Image from "next/image";
import { Form, Formik } from "formik";
import { Title, CustomSelect } from "@/app/(components)";
import { customStyles } from "@/app/(styles)/customStyles";
import {
  createAudioTrack,
  fetchAllAudioTracks,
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
  onUpdate: (trackId: string, updatedData: any) => void;
}

const EditTrackModal: React.FC<EditTrackModalProps> = ({
  isOpen,
  toggleModal,
  trackId,
  initialPace,
  initialIntensity,
  initialDistance,
  onUpdate,
}) => {
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);
  const [selectedPace, setSelectedPace] = useState(null);
  const [selectedIntensity, setSelectedIntensity] = useState(null);
  const [selectedDistance, setSelectedDistance] = useState(null);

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
    }
  }, [isOpen, dispatch, initialPace, initialIntensity, initialDistance]);

  const handleSubmit = (values) => {
    const updatedTrackData = {
      pace_id: selectedPace ? selectedPace.value : "",
      paceTitle: selectedPace ? selectedPace.label : "",
      intensity_id: selectedIntensity ? selectedIntensity.value : "",
      intensityTitle: selectedIntensity ? selectedIntensity.label : "",
      distance_id: selectedDistance ? selectedDistance.value : "",
      distanceTitle: selectedDistance ? selectedDistance.label : "",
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
            initialValues={{
              pace_id: "",
              intensity_id: "",
              distance_id: "",
            }}
            onSubmit={(values, { setSubmitting }) => {
              handleSubmit(values);
              setSubmitting(false);
            }}
          >
            {({ setFieldValue, values, isSubmitting }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="programPace" className={styles.inputTitle}>
                  Pace
                </label>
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

                <label htmlFor="programIntensity" className={styles.inputTitle}>
                  Intensity
                </label>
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

                <label htmlFor="programDistance" className={styles.inputTitle}>
                  Distance
                </label>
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
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default EditTrackModal;
