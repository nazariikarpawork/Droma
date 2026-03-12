"use client";
import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import styles from "./TracksModal.module.scss";
import CloseIcon from "../../../../../public/images/close.svg";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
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
} from "@/redux/audio/audio.slice";
import { useDispatch } from "react-redux";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import * as Yup from "yup";

interface TrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const TrackModal: React.FC<TrackModalProps> = ({ isOpen, toggleModal }) => {
  const dispatch = useDispatch();
  const [fileName, setFileName] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [audioDuration, setAudioDuration] = useState(null);
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    pace_id: Yup.string().required("Pace is required"),
    intensity_id: Yup.string().required("Intensity is required"),
    distance_id: Yup.string().required("Distance is required"),
  });

  useEffect(() => {
    if (isOpen) {
      // Fetching dropdown options when modal opens
      dispatch(fetchPaceId()).then((response) => {
        setPaceOptions(
          response.payload.map((option) => ({
            value: option._id,
            label: option.title,
          }))
        );
      });
      dispatch(fetchIntensityId()).then((response) => {
        setIntensityOptions(
          response.payload.map((option) => ({
            value: option._id,
            label: option.title,
          }))
        );
      });
      dispatch(fetchDistanceId()).then((response) => {
        setDistanceOptions(
          response.payload.map((option) => ({
            value: option._id,
            label: option.title,
          }))
        );
      });
    } else {
      clearFileData();
    }
  }, [isOpen, dispatch]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setFileName(file.name);
      setAudioFile(file);
      handleAudioUpload(file);
    }
  };

  const handleAudioUpload = (file: Blob) => {
    const reader = new FileReader();
    reader.readAsArrayBuffer(file);

    reader.onload = async () => {
      const arrayBuffer = reader.result;
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      try {
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        const duration = audioBuffer.duration;
        setAudioDuration(duration);
      } catch (error) {
        console.error("Error processing audio file:", error);
      }
    };

    reader.onerror = (error) => {
      console.error("Error reading audio file:", error);
    };
  };

  const clearFileData = () => {
    setFileName("");
    setAudioFile(null);
    setAudioDuration(null);
    setIsLoading(false);
  };

  const handleSubmit = (values, setSubmitting) => {
    if (!isFormComplete(values)) {
      setSubmitting(false);
      return;
    }

    setIsLoading(true);
    const roundedDuration = Math.round(audioDuration || 0);
    const audioData = {
      ...values,
      audioFile,
      duration: roundedDuration,
    };

    dispatch(createAudioTrack(audioData))
      .then(() => {
        toggleModal();
        dispatch(fetchAllAudioTracks());
      })
      .catch((error) => {
        console.error("Error adding audio track: ", error);
      })
      .finally(() => {
        setIsLoading(false);
        setSubmitting(false);
        clearFileData();
      });
  };

  const isFormComplete = (values) => {
    return values.pace_id && values.intensity_id && values.distance_id && audioFile;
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
            <Title black={true} text="Add Audio Track" />
          </div>
          <Formik
            initialValues={{
              pace_id: "",
              intensity_id: "",
              distance_id: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
              handleSubmit(values, setSubmitting);
            }}
          >
            {({ setFieldValue, values, isSubmitting, isValid }) => (
              <Form className={styles.formikBox}>
                <label htmlFor="audioUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="audioUpload"
                    name="audioUpload"
                    style={{ display: "none" }}
                    accept="audio/*"
                    onChange={handleFileSelect}
                  />
                  <div className={styles.uploadButton}>
                    <span className={styles.plusIcon}>
                      <Image src={AddFolderIcon} alt="Add Folder" />
                    </span>
                    {fileName ? (
                      <span className={styles.fileName}>
                        {`${fileName.slice(0, 15)} uploaded`}
                      </span>
                    ) : (
                      <span className={styles.fileName}>Upload audio file</span>
                    )}
                  </div>
                </label>
                <label htmlFor="programPace" className={styles.inputTitle}>
                  Pace
                </label>
                <CustomSelect
                  options={paceOptions}
                  onChange={(option) =>
                    setFieldValue("pace_id", option ? option.value : "")
                  }
                  value={
                    paceOptions.find(
                      (option) => option.value === values.pace_id
                    ) || null
                  }
                  noOptionText="No pace found"
                  placeholder="Select Pace"
                  sort={false}
                />

                <label htmlFor="programIntensity" className={styles.inputTitle}>
                  Intensity
                </label>

                <CustomSelect
                  options={intensityOptions}
                  onChange={(option) =>
                    setFieldValue("intensity_id", option ? option.value : "")
                  }
                  value={
                    intensityOptions.find(
                      (option) => option.value === values.intensity_id
                    ) || null
                  }
                  noOptionText="No intensity found"
                  placeholder="Select Intensity"
                  sort={false}
                />

                <label htmlFor="programDistance" className={styles.inputTitle}>
                  Distance
                </label>
                <CustomSelect
                  options={distanceOptions}
                  onChange={(option) =>
                    setFieldValue("distance_id", option ? option.value : "")
                  }
                  value={
                    distanceOptions.find(
                      (option) => option.value === values.distance_id
                    ) || null
                  }
                  noOptionText="No distance found"
                  placeholder="Select Distance"
                  sort={false}
                />
                <div
                  className={`
                    ${styles.submitButton} 
                    ${
                      !isSubmitting && !isLoading && isFormComplete(values)
                        ? styles.active
                        : styles.disabled
                    }
                  `}
                >
                  <ButtonWithLoader
                    zeroMargins={true}
                    isLoading={isSubmitting || isLoading}
                    type="submit"
                    disabled={
                      !isFormComplete(values) || isSubmitting || isLoading
                    }
                  >
                    Save
                  </ButtonWithLoader>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default TrackModal;