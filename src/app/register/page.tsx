"use client";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./register.module.scss";
import {
  AuthLogoBanner,
  AuthSwitchPrompt,
  Loader,
  PasswordInput,
} from "../(components)/index";
import Image from "next/image";
import Logo from "../../../public/images/logo/TFLogo.png";
import { useDispatch } from "react-redux";
import { registerUser } from "@/redux/user/user.slice";
import { unwrapResult } from "@reduxjs/toolkit";
import { ThreeDots } from "react-loader-spinner";
import ButtonWithLoader from "../(components)/AuthButtonWithLoader/AuthButtonWithLoader";
import AuthHeader from "../(components)/AuthHeader/AuthHeader";

const Register: NextPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value) return "Please enter your full name";
        break;
      case "email":
        if (!value) return "Please enter your email";
        else if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email format";
        break;
      case "password":
        if (!value) return "Please create a password";
        else if (value.length < 6)
          return "Password must be at least 6 characters";
        else if (!/[A-Z]/.test(value))
          return "Password must contain at least one uppercase letter";
        else if (!/\d/.test(value))
          return "Password must contain at least one digit";
        break;
      case "confirmPassword":
        if (!value) return "Please confirm your password";
        else if (value !== formData.password) return "Passwords do not match";
        break;
      default:
        return "";
    }
    return "";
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

    // Перед відправленням запиту встановіть isLoading в true

    setIsLoading(true);

    const newErrors = Object.keys(formData).reduce((acc, fieldName) => {
      acc[fieldName] = validateField(fieldName, formData[fieldName]);
      return acc;
    }, {});

    setTouched({
      fullName: true,
      email: true,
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
        // Після відправлення запиту встановіть isLoading в false
        setIsLoading(false);
      }
    } else {
      // Якщо є помилки валідації, також встановіть isLoading в false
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
          {/* Full Name Field */}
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

          {/* Email Field */}
          <div className={styles.inputBox}>
            <label className={styles.inputTitle} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className={`${styles.inputField} ${
                errors.email ? styles.inputError : ""
              }`}
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email && (
              <p className={styles.errorMessage}>{errors.email}</p>
            )}
          </div>

          {/* Password Fields */}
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
