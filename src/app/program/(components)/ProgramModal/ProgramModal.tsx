"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./ProgramModal.module.scss";
import AddFolderIcon from "../../../../../public/images/folder-add.svg";
import Image from "next/image";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import ModalShell from "@/app/(components)/ModalShell/ModalShell";
import { useDispatch } from "react-redux";
import { createProgram } from "@/redux/program/program.slice";
import { useRouter } from "next/navigation";
import { AppDispatch } from "@/redux/store";

interface ProgramModalProps {
  isOpen: boolean;
  toggleModal: () => void;
}

const FORM_ID = "createProgramForm";

const validationSchema = Yup.object({
  programTitle: Yup.string().required("Enter Program title"),
  programGoal: Yup.string().required("Enter program goal"),
  description: Yup.string().required("Enter program description"),
  file: Yup.mixed().required("Upload Cover photo of a program"),
});

const ProgramModal: React.FC<ProgramModalProps> = ({ isOpen, toggleModal }) => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setFile(null);
      setPreviewUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [isOpen]);

  // Object URLs are only valid until revoked, so tie each one to the file it previews.
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <Formik
      initialValues={{
        programTitle: "",
        programGoal: "",
        file: null,
        description: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting, resetForm }) => {
        const formData = new FormData();
        if (file) {
          formData.append("image", file);
        }
        formData.append("title", values.programTitle);
        formData.append("goal", values.programGoal);
        formData.append("description", values.description);

        try {
          const result = await dispatch(createProgram(formData)).unwrap();
          router.push(`/program/${result.program._id}?test=true`);
          resetForm();
          setFile(null);
          toggleModal();
        } catch (error) {
          console.error("Failed to create program", error);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, setFieldValue }) => (
        <ModalShell
          isOpen={isOpen}
          onClose={toggleModal}
          title="Create new program"
          subtitle="Programs hold a week-by-week plan. You can add weeks and attach coaching audio once it exists."
          size="md"
          footer={
            <div className={styles.footerActions}>
              <button type="button" className={styles.secondaryButton} onClick={toggleModal}>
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
                Continue
              </button>
            </div>
          }
        >
          <Form id={FORM_ID} className={styles.form}>
            <div className={styles.field}>
              <span className={styles.label}>Cover photo</span>
              <label htmlFor="imageUpload" className={styles.uploadField}>
                <input
                  type="file"
                  id="imageUpload"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  accept="image/jpeg, image/png"
                  onChange={(event) => {
                    const selected = event.currentTarget.files?.[0] ?? null;
                    setFile(selected);
                    setFieldValue("file", selected);
                  }}
                />
                {previewUrl ? (
                  <Image
                    className={styles.preview}
                    src={previewUrl}
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                  />
                ) : (
                  <span className={styles.uploadIcon}>
                    <Image src={AddFolderIcon} alt="" width={24} height={24} />
                  </span>
                )}
                <span className={styles.uploadText}>
                  <span className={styles.uploadTitle}>
                    {file ? file.name : "Upload cover photo"}
                  </span>
                  <span className={styles.uploadHint}>
                    {file ? "Click to replace" : "JPG or PNG"}
                  </span>
                </span>
              </label>
              <ErrorMessage name="file" component="div" className={styles.error} />
            </div>

            <div className={styles.field}>
              <label htmlFor="programTitle" className={styles.label}>
                Program title
              </label>
              <Field
                id="programTitle"
                name="programTitle"
                placeholder="e.g. Couch to 5K"
                className={styles.input}
              />
              <ErrorMessage name="programTitle" component="div" className={styles.error} />
            </div>

            <div className={styles.field}>
              <label htmlFor="programGoal" className={styles.label}>
                Goal
              </label>
              <Field
                id="programGoal"
                name="programGoal"
                placeholder="What runners achieve by the end"
                className={styles.input}
              />
              <ErrorMessage name="programGoal" component="div" className={styles.error} />
            </div>

            <div className={styles.field}>
              <label htmlFor="programDescription" className={styles.label}>
                Program description
              </label>
              <Field
                as="textarea"
                id="programDescription"
                name="description"
                placeholder="Enter a description"
                className={styles.textarea}
                rows={3}
              />
              <ErrorMessage name="description" component="div" className={styles.error} />
            </div>
          </Form>
        </ModalShell>
      )}
    </Formik>
  );
};

export default ProgramModal;
