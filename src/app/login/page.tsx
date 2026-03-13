"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo, loginUser } from "../../redux/user/user.slice";
import { RootState } from "../../redux/store";
import styles from "./login.module.scss";
import Link from "next/link";
import { NextPage } from "next";
import {
  AuthLogoBanner,
  AuthSwitchPrompt,
  Loader,
  PasswordInput,
} from "../(components)";
import dynamic from "next/dynamic";
import ButtonWithLoader from "../(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";

const LoginPage: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  
    if (!email || !password) {
      setErrorMessage("Fill in the email and password fields to log in."); 
      return;
    }
  
    setErrorMessage("");
    setIsLoading(true);
  
    try {
      await dispatch(loginUser({ email, password }));
      setIsLoading(false); 
      router.push("/");
    } catch (error) {
      setIsLoading(false);
      setErrorMessage("Login failed. Please check your email and password or try again later.");
      console.error("Помилка при логіні:", error);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Log in"
          suptitleText="Welcome back to Droma Fitness!" 
        />
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              placeholder="Enter your email address"
              className={
                isSubmitted && !email
                  ? `${styles.emailInput} ${styles.inputError}`
                  : styles.emailInput
              }
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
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
          {/* {isSubmitted && errorMessage && (
            <p className={styles.errorText}>{errorMessage}</p>
          )} */}
           {errorMessage && (
        <p className={styles.errorText}>
          {errorMessage}
        </p>
      )}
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

