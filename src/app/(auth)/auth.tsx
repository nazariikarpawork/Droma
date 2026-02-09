"use client";
import React, { useState } from "react";
import styles from "../(styles)/container.module.scss";
import { Header, SideBar } from "@/app/(layout)";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import LoginPage from "@/app/login/page";
import { usePathname } from "next/navigation";
import Register from "../register/page";
import ForgotPassword from "../forgot/page";

const Auth: React.FC<{ children: any }> = ({ children }) => {
  const userInfo = useSelector((state: RootState) => state.user.userInfo);

  if (!userInfo) {
    const isLoginPage = usePathname() === '/login';
    const isRegisterPage = usePathname() === '/register';
    const isForgotPasswordPage = usePathname() === '/forgot';
  
    if (isLoginPage) {
      return <LoginPage />;
    } else if (isRegisterPage) {
      return <Register />;
    } else if (isForgotPasswordPage) {
      return <ForgotPassword />;
    } else {
      return <LoginPage />; 
    }
  }

  return (
    <>
      <div className={styles.sideBarContainer}>
        <SideBar />
      </div>
      <div className={styles.mainContainer}>
        <Header />
        <main>{children}</main>
      </div>
    </>
  );
};

export default Auth;
