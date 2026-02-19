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
import { AuthLogoBanner, Loader } from "../(components)";
import Link from "next/link";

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
      setIsLoading(false); // Після завершення запиту встановлення isLoading в false
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Forgot password</p>
        <p className={styles.suptitle}>
          Enter email address associated with your profile
        </p>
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
          <button className={styles.loginBtn} type="submit" disabled={isLoading}>
          <div className={styles.loaderWrapper}>
            {isLoading ? (
              
                <Loader/>
          
            ) : (
              "Continue"
            )}
                </div>
          </button>
          <p className={styles.registerText}>
            Have an account?
            <Link className={styles.registedLink} href="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
