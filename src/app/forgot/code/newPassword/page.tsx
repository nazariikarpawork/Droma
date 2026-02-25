"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import styles from "./newPassword.module.scss";
import { NextPage } from "next";
import { AuthLogoBanner, Loader, PasswordInput } from "../../../(components)";
import { resetPassword } from "@/redux/forgot/forgot.slice";
import ButtonWithLoader from "@/app/(components)/AuthButtonWithLoader/AuthButtonWithLoader";
import AuthHeader from "@/app/(components)/AuthHeader/AuthHeader";

const EMAIL_KEY = "userEmail";

const NewPassword: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user.userInfo);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Оголошення стану isLoading
  const emailFromStorage = localStorage.getItem(EMAIL_KEY);
  console.log(emailFromStorage, "emailFromStorage");
  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailFromStorage = localStorage.getItem(EMAIL_KEY);
    console.log(emailFromStorage, "emailFromStorage");

    if (!emailFromStorage) {
      console.error("Email not found in storage");
      return;
    }

    if (password !== confirmPassword) {
      console.error("Passwords do not match");
      return;
    }
    setIsLoading(true);
    try {
      const response = await dispatch(
        resetPassword({ email: emailFromStorage, newPassword: password })
      );
      console.log(emailFromStorage, password);
      console.log("Password change successful", response);
      console.log("Password change successful", response);

      router.push("/login");
    } catch (error) {
      console.error("Failed to change password", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="New password"
          suptitleText="Please enter something you will remember"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="newPassword">
              Create password
            </label>
            <PasswordInput
              id="newPassword"
              placeholder="Enter new password"
              value={password}
              onChange={(value) => setPassword(value)}
            />
          </div>
          <div className={styles.inputBox} style={{ marginTop: "32px" }}>
            <label className={styles.inputTitle} htmlFor="confirmNewPassword">
              Repeat password
            </label>
            <PasswordInput
              id="confirmNewPassword"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={(value) => setConfirmPassword(value)}
            />
          </div>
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

export default NewPassword;
