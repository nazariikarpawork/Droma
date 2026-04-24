"use client";
import React, { useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import styles from "./Logout.module.scss";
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
          <svg
            className={styles.logoutButtonImg}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 12L19 12M19 12L17 10M19 12L17 14M15 16L15 19C15 20.1046 14.1046 21 13 21L7 21C5.89543 21 5 20.1046 5 19L5 5C5 3.89543 5.89543 3 7 3L13 3C14.1046 3 15 3.89543 15 5L15 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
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
