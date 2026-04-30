"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { unwrapResult } from "@reduxjs/toolkit";
import { fetchUserInfo, loginUser } from "../../redux/user/user.slice";
import { AppDispatch, RootState } from "../../redux/store";
import styles from "./login.module.scss";
import Link from "next/link";
import { NextPage } from "next";
import {
  AuthLogoBanner,
  AuthSwitchPrompt,
  PasswordInput,
} from "../(components)";
import dynamic from "next/dynamic";
import ButtonWithLoader from "../(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";
import EmailInput from "../(components)/EmailInput/EmailInput";

const LoginPage: NextPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (!email || !password) {
      setErrorMessage("Fill in the email and password fields to log in.");
      return;
    }

    setErrorMessage("");
    setIsLoading(true);

    try {
      // Unwrapped so a rejected login lands in the catch below; a bare
      // dispatch resolves either way and a wrong password showed nothing.
      unwrapResult(await dispatch(loginUser({ email, password })));
      setIsLoading(false);
      router.push("/");
    } catch (error) {
      setIsLoading(false);
      setErrorMessage(
        "Login failed. Please check your email and password or try again later."
      );
      console.error("Помилка при логіні:", error);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Log in"
          suptitleText="Welcome back to Droma."
          kicker="Coach access"
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <EmailInput initialValue={email} onEmailChange={setEmail} />
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="password">
              Password
            </label>
            <PasswordInput
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={setPassword}
              error={isSubmitted && !password ? " " : ""}
            />
          </div>
          {errorMessage && <p className={styles.errorText}>{errorMessage}</p>}
          <p className={styles.forgotPassword}>
            <Link className={styles.forgotPasswordText} href="/forgot">
              Forgot password?
            </Link>
          </p>
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Log in
          </ButtonWithLoader>
        </form>
        <AuthSwitchPrompt
          text="Don’t have an account?"
          linkText="Sign up"
          linkHref="/register"
        />
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });
