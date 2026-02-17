"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserInfo, loginUser } from "../../redux/user/user.slice";
import { RootState } from "../../redux/store";
import styles from "./login.module.scss";
import Link from "next/link";
import { NextPage } from "next";
import { AuthLogoBanner, PasswordInput } from "../(components)";
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import dynamic from "next/dynamic";

const LoginPage: NextPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const userInfo = useSelector((state: RootState) => state.user);

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  // const [error, setError] = useState<string>("");

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <Image className={styles.logo} src={Logo} alt="Logo" />
        <p className={styles.title}>Log in</p>
        <p className={styles.suptitle}>Welcome back to Droma Fitness!</p>
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email:
            </label>
            <input
              id="email"
              placeholder="Enter your email address"
              className={
                userInfo.errorMessage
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
              id='password'
              placeholder="Enter password"
              value={password}
              onChange={setPassword}
              error={userInfo.errorMessage}
            />
            {userInfo.errorMessage && (
              <p className={styles.errorText}>{userInfo.errorMessage}</p>
            )}
          </div>
          <p className={styles.forgotPassword}>
            <Link className={styles.forgotPasswordText} href="/forgot">
              Forgot password?
            </Link>
          </p>
          <button className={styles.loginBtn} type="submit">
            Log in
          </button>
        </form>
        <p className={styles.registerText}>
          Don’t have an account?
          <Link className={styles.registedLink} href="/register">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });
