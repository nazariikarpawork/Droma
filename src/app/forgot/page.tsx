"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { sendCode } from "../../redux/forgot/forgot.slice";
import { unwrapResult } from "@reduxjs/toolkit";
import { RootState, AppDispatch } from "../../redux/store";
import styles from "./forgotPassword.module.scss";
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import { NextPage } from "next";
import { AuthLogoBanner, AuthSwitchPrompt, Loader } from "../(components)";
import Link from "next/link";
import ButtonWithLoader from "../(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";

const ForgotPassword: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const userInfo = useSelector((state: RootState) => state.user.userInfo);

  const [email, setEmail] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Оголошення стану isLoading

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true); // Встановлення isLoading в true перед відправкою запиту

    try {
      const actionResult = await dispatch(sendCode({ email }));
      const result = unwrapResult(actionResult);

      localStorage.setItem("userEmail", email);

      router.push("/forgot/code");
    } catch (rejectedValueOrSerializedError) {
      console.error("Request failed", rejectedValueOrSerializedError);
      setErrorMessage(
        "Failed to send code. Please check your email and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Forgot password"
          suptitleText="Enter email address associated with your profile"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email:
            </label>
            <input
              id="email"
              placeholder="Enter your email address"
              className={
                errorMessage
                  ? `${styles.emailInput} ${styles.inputError}`
                  : styles.emailInput
              }
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errorMessage && (
              <p className={styles.errorMessage}>{errorMessage}</p>
            )}
          </div>
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Continue
          </ButtonWithLoader>
          <AuthSwitchPrompt
            text="Have an account?"
            linkText=" Login"
            linkHref="/login"
          />
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
