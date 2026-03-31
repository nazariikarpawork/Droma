"use client";
import React, { useEffect, useState } from "react";
import styles from "./TracksModal.module.scss";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Form, Formik } from "formik";
import { CustomSelect } from "@/app/(components)";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";
import {
  createAudioTrack,
  fetchAllAudioTracks,
  fetchDistanceId,
  fetchIntensityId,
  fetchPaceId,
} from "@/redux/audio/audio.slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import * as Yup from "yup";

interface TrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const FORM_ID = "addAudioTrackForm";

const validationSchema = Yup.object().shape({
  pace_id: Yup.string().optional(),
  intensity_id: Yup.string().optional(),
  distance_id: Yup.string().optional(),
  incline: Yup.string().optional(),
  cadence: Yup.string().optional(),
  part_number: Yup.number().optional().min(1, "Must be at least 1"),
});

const formatDuration = (seconds: number | null): string => {
  if (!seconds) return "";
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

const TrackModal: React.FC<TrackModalProps> = ({ isOpen, toggleModal }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [fileName, setFileName] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioDuration, setAudioDuration] = useState<number | null>(null);
  const [paceOptions, setPaceOptions] = useState<any[]>([]);
  const [intensityOptions, setIntensityOptions] = useState<any[]>([]);
  const [distanceOptions, setDistanceOptions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchPaceId()).then((response: any) => {
        setPaceOptions(
          response.payload.map((option: any) => ({ value: option._id, label: option.title }))
        );
      });
      dispatch(fetchIntensityId()).then((response: any) => {
        setIntensityOptions(
          response.payload.map((option: any) => ({ value: option._id, label: option.title }))
        );
      });
      dispatch(fetchDistanceId()).then((response: any) => {
        setDistanceOptions(
          response.payload.map((option: any) => ({ value: option._id, label: option.title }))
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
      const arrayBuffer = reader.result as ArrayBuffer;
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      try {
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        setAudioDuration(audioBuffer.duration);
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

  const handleSubmit = (values: any, setSubmitting: (value: boolean) => void) => {
    if (!isFormComplete(values)) {
      setSubmitting(false);
      return;
    }

    setIsLoading(true);
    const audioData = {
      ...values,
      audioFile,
      duration: Math.round(audioDuration || 0),
    };

    dispatch(createAudioTrack(audioData))
      .then(() => {
        toggleModal();
        dispatch(fetchAllAudioTracks());
      })
      .catch((error: unknown) => {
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
  const hasTrigger = (values: any) =>
    Boolean(values.distance_id || values.incline || values.cadence || values.pace_id);

  const isFormComplete = (values: any) => Boolean(audioFile) && hasTrigger(values);

  return (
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
      onSubmit={(values, { setSubmitting }) => handleSubmit(values, setSubmitting)}
    >
      {({ setFieldValue, values, isSubmitting }) => {
        const missingTrigger = Boolean(audioFile) && !hasTrigger(values);

        return (
          <ModalShell
            isOpen={isOpen}
            onClose={toggleModal}
            title="Add audio track"
            subtitle="Tag the track so the app knows when to play it during a run."
            size="lg"
            footer={
              <div className={styles.footer}>
                {missingTrigger && (
                  <p className={styles.footerWarning}>
                    Pick at least one of Distance, Incline, Cadence or Pace — without a trigger
                    this track will never play during a run.
                  </p>
                )}
                <div className={styles.footerActions}>
                  <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
                    Cancel
                  </button>
                  {/* Lives outside <Form>, so it submits via the form's id. */}
                  <button
                    type="submit"
                    form={FORM_ID}
                    className={styles.primaryButton}
                    disabled={!isFormComplete(values) || isSubmitting || isLoading}
                  >
                    {(isSubmitting || isLoading) && (
                      <span className={styles.spinner} aria-hidden="true" />
                    )}
                    Save
                  </button>
                </div>
              </div>
            }
          >
            <Form id={FORM_ID} className={styles.form}>
              <div className={styles.field}>
                <span className={styles.label}>Audio file</span>
                <label htmlFor="audioUpload" className={styles.uploadField}>
                  <input
                    type="file"
                    id="audioUpload"
                    name="audioUpload"
                    style={{ display: "none" }}
                    accept="audio/*"
                    onChange={handleFileSelect}
                  />
                  <span className={styles.uploadIcon}>
                    <Image src={AddFolderIcon} alt="" width={24} height={24} />
                  </span>
                  <span className={styles.uploadText}>
                    <span className={styles.uploadTitle}>
                      {fileName || "Upload audio track"}
                    </span>
                    <span className={styles.uploadHint}>
                      {fileName
                        ? `Click to replace${
                            audioDuration ? ` · ${formatDuration(audioDuration)}` : ""
                          }`
                        : "MP3 or WAV"}
                    </span>
                  </span>
                </label>
              </div>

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
                      onChange={(option: any) =>
                        setFieldValue("distance_id", option ? option.value : "")
                      }
                      value={
                        distanceOptions.find((option) => option.value === values.distance_id) ||
                        null
                      }
                      noOptionText="No distance found"
                      placeholder="Select Distance"
                      sort={false}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>Incline / Decline</label>
                    <CustomSelect
                      options={inclineOptions}
                      onChange={(option: any) =>
                        setFieldValue("incline", option ? option.value : "")
                      }
                      value={
                        inclineOptions.find((option) => option.value === values.incline) || null
                      }
                      noOptionText="No incline found"
                      placeholder="Select Incline"
                      sort={false}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>Cadence check</label>
                    <CustomSelect
                      options={cadenceOptions}
                      onChange={(option: any) =>
                        setFieldValue("cadence", option ? option.value : "")
                      }
                      value={
                        cadenceOptions.find((option) => option.value === values.cadence) || null
                      }
                      noOptionText="No cadence found"
                      placeholder="Select Cadence"
                      sort={false}
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>Pace</label>
                    <CustomSelect
                      options={paceOptions}
                      onChange={(option: any) =>
                        setFieldValue("pace_id", option ? option.value : "")
                      }
                      value={paceOptions.find((option) => option.value === values.pace_id) || null}
                      noOptionText="No pace found"
                      placeholder="Select Pace"
                      sort={false}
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
                      onChange={(option: any) =>
                        setFieldValue("intensity_id", option ? option.value : "")
                      }
                      value={
                        intensityOptions.find((option) => option.value === values.intensity_id) ||
                        null
                      }
                      noOptionText="No intensity found"
                      placeholder="Select Intensity"
                      sort={false}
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
        );
      }}
    </Formik>
  );
};

export default TrackModal;
