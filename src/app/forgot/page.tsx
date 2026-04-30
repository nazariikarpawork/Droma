"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { sendCode } from "../../redux/forgot/forgot.slice";
import { unwrapResult } from "@reduxjs/toolkit";
import { RootState, AppDispatch } from "../../redux/store";
import styles from "./forgotPassword.module.scss";
import { NextPage } from "next";
import { AuthLogoBanner, AuthSwitchPrompt } from "../(components)";
import ButtonWithLoader from "../(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";
import EmailInput from "../(components)/EmailInput/EmailInput";

const ForgotPassword: NextPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  const [email, setEmail] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleEmailChange = (newEmail: string) => {
    setEmail(newEmail);
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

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
          kicker="Recovery 01 / 03"
          suptitleText="Enter email address associated with your profile"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <EmailInput // Use your custom EmailInput component
            initialValue={email}
            onEmailChange={handleEmailChange}
          />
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
