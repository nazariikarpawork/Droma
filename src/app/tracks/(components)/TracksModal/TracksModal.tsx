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
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";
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
  const validationSchema = Yup.object().shape({
    pace_id: Yup.string().optional(),
    intensity_id: Yup.string().optional(),
    distance_id: Yup.string().optional(),
    incline: Yup.string().optional(),
    cadence: Yup.string().optional(),
    part_number: Yup.number().optional().min(1, "Must be at least 1"),
  });
  const [paceOptions, setPaceOptions] = useState([]);
  const [intensityOptions, setIntensityOptions] = useState([]);
  const [distanceOptions, setDistanceOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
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

  // The app never plays an untagged track: it picks tracks either by run phase
  // (Distance) or by a fired GPS trigger (Incline / Cadence / Pace). Saving a track
  // with none of those set produces audio the runner can never hear, so require one.
  const hasTrigger = (values) =>
    Boolean(values.distance_id || values.incline || values.cadence || values.pace_id);

  const isFormComplete = (values) => {
    return Boolean(audioFile) && hasTrigger(values);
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
              incline: "",
              cadence: "",
              part_number: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
              handleSubmit(values, setSubmitting);
            }}
          >
            {({ setFieldValue, values, isSubmitting, isValid }) => (
              <Form className={styles.formikBox}>
                <div className={styles.fullWidth}>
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
                          {`${fileName.slice(0, 25)}${fileName.length > 25 ? '...' : ''} uploaded`}
                        </span>
                      ) : (
                        <span className={styles.fileName}>Upload audio track (MP3, WAV)</span>
                      )}
                    </div>
                  </label>
                </div>

                <div className={styles.gridContainer}>
                  <h3 className={styles.sectionTitle}>Workout Parameters</h3>
                  
                  <div className={styles.inputGroup}>
                    <label htmlFor="programPace" className={styles.inputTitle}>Pace</label>
                    <CustomSelect
                      options={paceOptions}
                      onChange={(option) => setFieldValue("pace_id", option ? option.value : "")}
                      value={paceOptions.find((option) => option.value === values.pace_id) || null}
                      noOptionText="No pace found"
                      placeholder="Select Pace"
                      sort={false}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programIntensity" className={styles.inputTitle}>Intensity</label>
                    <CustomSelect
                      options={intensityOptions}
                      onChange={(option) => setFieldValue("intensity_id", option ? option.value : "")}
                      value={intensityOptions.find((option) => option.value === values.intensity_id) || null}
                      noOptionText="No intensity found"
                      placeholder="Select Intensity"
                      sort={false}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programDistance" className={styles.inputTitle}>Distance</label>
                    <CustomSelect
                      options={distanceOptions}
                      onChange={(option) => setFieldValue("distance_id", option ? option.value : "")}
                      value={distanceOptions.find((option) => option.value === values.distance_id) || null}
                      noOptionText="No distance found"
                      placeholder="Select Distance"
                      sort={false}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programIncline" className={styles.inputTitle}>Incline / Decline</label>
                    <CustomSelect
                      options={inclineOptions}
                      onChange={(option) => setFieldValue("incline", option ? option.value : "")}
                      value={inclineOptions.find((option) => option.value === values.incline) || null}
                      noOptionText="No incline found"
                      placeholder="Select Incline"
                      sort={false}
                    />
                  </div>

                  <h3 className={styles.sectionTitle}>Specific Cues & Sequencing</h3>

                  <div className={styles.inputGroup}>
                    <label htmlFor="programCadence" className={styles.inputTitle}>Cadence Check</label>
                    <CustomSelect
                      options={cadenceOptions}
                      onChange={(option) => setFieldValue("cadence", option ? option.value : "")}
                      value={cadenceOptions.find((option) => option.value === values.cadence) || null}
                      noOptionText="No cadence found"
                      placeholder="Select Cadence"
                      sort={false}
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

                {audioFile && !hasTrigger(values) && (
                  <div className={styles.fullWidth} style={{ marginTop: "16px" }}>
                    <span style={{ color: "#d9822b", fontSize: "13px", lineHeight: "18px" }}>
                      Pick at least one of Distance, Incline, Cadence or Pace — without a
                      trigger this track will never play during a run.
                    </span>
                  </div>
                )}

                <div className={styles.fullWidth} style={{ marginTop: "32px" }}>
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