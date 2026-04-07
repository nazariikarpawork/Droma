"use client";
import { NextPage } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./register.module.scss";
import {
  AuthLogoBanner,
  AuthSwitchPrompt,
  PasswordInput,
} from "../(components)/index";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser } from "@/redux/user/user.slice";
import { unwrapResult } from "@reduxjs/toolkit";
import ButtonWithLoader from "../(components)/ButtonWithLoader/ButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";
import { AppDispatch, RootState } from "@/redux/store";
import EmailInput from "../(components)/EmailInput/EmailInput";
const Register: NextPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const [errors, setErrors] = useState({
    fullName: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({
    fullName: false,
    password: false,
    confirmPassword: false,
  });

  const handleEmailChange = (email) => {
    setFormData({ ...formData, email });
    setErrors({ ...errors, email: "" });
  };

  const validateField = (name, value) => {
    // Validation logic here
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (touched[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const newErrors = Object.keys(formData).reduce((acc, fieldName) => {
      acc[fieldName] = validateField(fieldName, formData[fieldName]);
      return acc;
    }, {});

    setTouched({
      fullName: true,
      password: true,
      confirmPassword: true,
    });

    setErrors(newErrors);

    if (Object.values(newErrors).every((error) => error === "")) {
      try {
        const response = await dispatch(
          registerUser({ ...formData, fullname: formData.fullName })
        );
        unwrapResult(response);
        localStorage.setItem("userEmail", formData.email);
        localStorage.setItem("userPassword", formData.password);
        router.push("/register/photo");
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <AuthLogoBanner />
      <div className={styles.login}>
        <AuthHeader
          titleText="Create Account"
          suptitleText="Here you can create training programs, record audio for trainings and track the progress of your clients"
        />
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="fullName">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              className={`${styles.inputField} ${
                errors.fullName ? styles.inputError : ""
              }`}
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.fullName && errors.fullName && (
              <p className={styles.errorMessage}>{errors.fullName}</p>
            )}
          </div>
          <div className={styles.inputBox}>
          <EmailInput
            initialValue={formData.email || ""}
            onEmailChange={handleEmailChange}
          />
          </div>

          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="password">
              Create Password
            </label>
            <PasswordInput
              id="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={(newValue) =>
                setFormData({ ...formData, password: newValue })
              }
              onBlur={handleBlur}
              error={touched.password && errors.password ? errors.password : ""}
            />
            {touched.password && errors.password && (
              <p className={styles.errorMessage}>{errors.password}</p>
            )}
          </div>

          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="confirmPassword">
              Confirm Password
            </label>
            <PasswordInput
              id="confirmPassword"
              placeholder="Repeat your password"
              value={formData.confirmPassword}
              onChange={(newValue) =>
                setFormData({ ...formData, confirmPassword: newValue })
              }
              onBlur={handleBlur}
              error={
                touched.confirmPassword && errors.confirmPassword
                  ? errors.confirmPassword
                  : ""
              }
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <p className={styles.errorMessage}>{errors.confirmPassword}</p>
            )}
          </div>
          <ButtonWithLoader
            isLoading={isLoading}
            type="submit"
            disabled={isLoading}
          >
            Continue
          </ButtonWithLoader>
        </form>
        <AuthSwitchPrompt
          text="Remember your password?"
          linkText="Login"
          linkHref="/login"
        />
      </div>
    </div>
  );
};

export default Register;
