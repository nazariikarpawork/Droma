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
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import dynamic from "next/dynamic";
import { ThreeDots } from "react-loader-spinner";
import ButtonWithLoader from "../(components)/AuthButtonWithLoader/AuthButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";

const LoginPage: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Додаємо стан isLoading

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    // Перевіряємо, чи обидва поля заповнені перед відправленням запиту
    if (!email || !password) {
      console.error("Будь ласка, заповніть усі поля");
      return;
    }

    setIsLoading(true);

    try {
      await dispatch(loginUser({ email, password }));
      router.push("/");
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Помилка при логіні:", error);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        {/* <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Log in</p>
        <p className={styles.suptitle}>Welcome back to Droma Fitness!</p> */}
        <AuthHeader
          titleText="Log in" // Передаємо текст для заголовка
          suptitleText="Welcome back to Droma Fitness!" // Передаємо текст для підзаголовка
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
                isSubmitted && userInfo.errorMessage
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
              Password:
            </label>
            <PasswordInput
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={setPassword}
              error={
                userInfo.errorMessage && isSubmitted
                  ? userInfo.errorMessage
                  : ""
              }
            />
            {isSubmitted && userInfo.errorMessage && (
              <p className={styles.errorText}>{userInfo.errorMessage}</p>
            )}
          </div>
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
