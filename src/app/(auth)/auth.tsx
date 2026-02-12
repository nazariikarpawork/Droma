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
import Code from "../forgot/code/page";
import NewPassword from "../forgot/code/newPassword/page";
import Photo from "../register/photo/page";
import MainContent from "./MainContent";
import dynamic from "next/dynamic";



const Auth: React.FC<{ children: any }> = ({ children }) => {
  const userInfo = useSelector((state: RootState) => state.user.userInfo);
  const pathname = usePathname();

  if (!userInfo) {
    if (pathname === '/login') {
      return <LoginPage />;
    } else if (pathname === '/register') {
      return <Register />;
    } else if (pathname === '/forgot') {
      return <ForgotPassword />;
    } else if (pathname === '/forgot/code') {
      return <Code />;
    } else if (pathname === '/forgot/code/newPassword') {
      return <NewPassword />;
    } else if (pathname === '/register/photo') {
      return <Photo />;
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
        <MainContent>{children}</MainContent>
      </div>
    </>
  );
};

export default dynamic(() => Promise.resolve(Auth), { ssr: false });

// export default Auth;
