import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import styles from "./EditTrackModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Form, Formik } from "formik";
import { Title } from "@/app/(components)";
import { customStyles } from "@/app/(styles)/customStyles";
import {
  createAudioTrack,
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
}

const EditTrackModal: React.FC<EditTrackModalProps> = ({
  isOpen,
  toggleModal,
  trackId,
}) => {
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchPaceId()).then((response) => {
        setPaceOptions(response.payload);
      });
      dispatch(fetchIntensityId()).then((response) => {
        setIntensityOptions(response.payload);
      });
      dispatch(fetchDistanceId()).then((response) => {
        setDistanceOptions(response.payload);
      });
    }
  }, [isOpen, dispatch]);


  const handleSubmit = (values) => {
    console.log("trackId:", trackId);
    console.log("Дані для відправки:", { ...values, id: trackId });
    dispatch(updateAudioTrack({ ...values, id: trackId }));
    toggleModal();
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
            <Title text="Edit Audio Track" />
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
            {({ values, handleChange, isSubmitting }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="programPace" className={styles.inputTitle}>
                  Pace
                </label>
                <select
                  id="programPace"
                  name="pace_id"
                  value={values.pace_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Pace
                  </option>
                  {paceOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

                <label htmlFor="programIntensity" className={styles.inputTitle}>
                  Intensity
                </label>
                <select
                  id="programIntensity"
                  name="intensity_id"
                  value={values.intensity_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Intensity
                  </option>
                  {intensityOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

                <label htmlFor="programDistance" className={styles.inputTitle}>
                  Distance
                </label>
                <select
                  id="programDistance"
                  name="distance_id"
                  value={values.distance_id}
                  onChange={handleChange}
                  className={styles.textField}
                >
                  <option value="" disabled hidden>
                    Select Distance
                  </option>
                  {distanceOptions.map((option) => (
                    <option key={option._id} value={option._id}>
                      {option.title}
                    </option>
                  ))}
                </select>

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
