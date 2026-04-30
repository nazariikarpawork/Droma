"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./photo.module.scss";
import { AuthLogoBanner, Loader } from "../../(components)/";
import { Camera } from "../../(svg)/AllSvg";
import { completeRegistration } from "@/redux/user/user.slice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import { unwrapResult } from "@reduxjs/toolkit";
import ButtonWithLoader from "@/app/(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";
import { AppDispatch, RootState } from "@/redux/store";
import {
  clearPendingRegistration,
  getPendingRegistration,
} from "../pendingRegistration";

const Photo = () => {
  const [avatar, setAvatar] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

  // `state.user` is the whole slice and always truthy, which bounced every new
  // trainer straight off this page; only `userInfo` says they are signed in.
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    } else if (!getPendingRegistration()) {
      // Reloaded mid-registration: the account exists, so just sign in.
      router.push("/login");
    }
  }, [userInfo, router]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAvatar(file);
      setError("");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!avatar) {
      setError("Please download your avatar");
      return;
    }

    const credentials = getPendingRegistration();
    if (!credentials) {
      router.push("/login");
      return;
    }

    setIsLoading(true);

    try {
      unwrapResult(
        await dispatch(completeRegistration({ ...credentials, avatar }))
      );
      clearPendingRegistration();
      router.push("/");
    } catch (error) {
      console.error("Error loading photo:", error);
      setError(
        (error as Error)?.message ||
          "Could not upload the photo. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Upload Photo"
          kicker="Step 02 / 02"
          suptitleText="Upload photo for your avatar"
        />
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div onClick={triggerFileInput} className={styles.imgInput}>
            {avatar ? (
              <img
                src={URL.createObjectURL(avatar)}
                alt="Avatar"
                className={styles.avatar}
              />
            ) : (
              <div className={styles.camera}>
                <Camera />
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            id="fileInput"
            type="file"
            onChange={handleImageChange}
            className={styles.inputField}
            accept="image/*"
            style={{ display: "none" }}
          />
          <p className={`${styles.error} ${error ? styles.visible : ""}`}>
            {error || " "}
          </p>
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Continue
          </ButtonWithLoader>
        </form>
      </div>
    </div>
  );
};

export default Photo;
