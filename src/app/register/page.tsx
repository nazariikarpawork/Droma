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
import { setPendingRegistration } from "./pendingRegistration";

type FieldName = "fullName" | "email" | "password" | "confirmPassword";
type FormFields = Record<FieldName, string>;

const Register: NextPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userInfo = useAppSelector((state: RootState) => state.user.userInfo);

  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const [formData, setFormData] = useState<FormFields>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (userInfo) {
      router.push("/");
    }
  }, [userInfo, router]);

  const [errors, setErrors] = useState<FormFields>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const handleEmailChange = (email: string) => {
    setFormData({ ...formData, email });
    setErrors({ ...errors, email: "" });
  };

  // Submitting requires every field to return "". This was once replaced by an
  // empty stub that returned undefined, which silently disabled registration.
  // The password rules mirror the backend's passwordValidator, so a password
  // the form accepts is one the server accepts too.
  const validateField = (name: FieldName, value: string): string => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Please enter your full name";
        break;
      case "email":
        if (!value) return "Please enter your email";
        else if (!/\S+@\S+\.\S+/.test(value)) return "Invalid email format";
        break;
      case "password":
        if (!value) return "Please create a password";
        else if (value.length < 6)
          return "Password must be at least 6 characters";
        else if (!/[a-z]/.test(value))
          return "Password must contain at least one lowercase letter";
        else if (!/[A-Z]/.test(value))
          return "Password must contain at least one uppercase letter";
        else if (!/\d/.test(value))
          return "Password must contain at least one digit";
        else if (!/^[a-zA-Z\d]+$/.test(value))
          return "Password can contain only letters and digits";
        break;
      case "confirmPassword":
        if (!value) return "Please confirm your password";
        else if (value !== formData.password) return "Passwords do not match";
        break;
    }
    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const name = e.target.name as FieldName;
    setFormData({ ...formData, [name]: value });

    if (touched[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const name = e.target.name as FieldName;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setServerError("");

    const newErrors = (Object.keys(formData) as FieldName[]).reduce(
      (acc, fieldName) => {
        acc[fieldName] = validateField(fieldName, formData[fieldName]);
        return acc;
      },
      {} as FormFields
    );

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
        setPendingRegistration({
          email: formData.email,
          password: formData.password,
        });
        router.push("/register/photo");
      } catch (error) {
        console.error(error);
        setServerError(
          (error as Error)?.message || "Registration failed. Please try again."
        );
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
          kicker="Step 01 / 02"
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
          {touched.email && errors.email && (
            <p className={styles.errorMessage}>{errors.email}</p>
          )}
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
          {serverError && <p className={styles.errorMessage}>{serverError}</p>}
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
