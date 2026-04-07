"use client";
import React, { useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import styles from "./Logout.module.scss";
import Image from "next/image";
import LogoutImg from "../../../../public/images/logout.svg";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";
import { clearUser } from "../../../redux/user/user.slice";
import { clearClients } from "@/redux/client/client.slice";
import { clearCoachData } from "@/redux/coach/coach.slice";

const Logout: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    dispatch(clearUser());
    dispatch(clearClients());
    dispatch(clearCoachData());

    toggleModal();

    router.push("/login");
  };

  const handleOpen = () => {
    onNavigate?.();
    toggleModal();
  };

  return (
    <>
      <div className={styles.logout}>
        <button className={styles.logoutButton} onClick={handleOpen}>
          <Image src={LogoutImg} alt="" className={styles.logoutButtonImg} />
          Logout
        </button>
      </div>

      <ConfirmDialog
        isOpen={isOpen}
        title="Log out"
        confirmLabel="Log out"
        onCancel={toggleModal}
        onConfirm={handleLogout}
      >
        <p>Are you sure you want to log out?</p>
      </ConfirmDialog>
    </>
  );
};

export default Logout;
