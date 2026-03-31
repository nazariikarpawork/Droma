"use client";
import React from "react";
import styles from "./ConfirmDialog.module.scss";
import ModalShell from "../ModalShell/ModalShell";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  /** `danger` paints the confirm button red for destructive actions. */
  tone?: "default" | "danger";
  children: React.ReactNode;
}

/**
 * Shared yes/no dialog. Logout, the two delete flows and the collection delete
 * were four near-identical copies of the same markup and styles before this.
 */
const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  onCancel,
  onConfirm,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  children,
}) => (
  <ModalShell
    isOpen={isOpen}
    onClose={onCancel}
    title={title}
    size="sm"
    footer={
      <div className={styles.actions}>
        <button type="button" className={styles.cancelButton} onClick={onCancel}>
          {cancelLabel}
        </button>
        <button
          type="button"
          className={tone === "danger" ? styles.dangerButton : styles.confirmButton}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    }
  >
    <div className={styles.body}>{children}</div>
  </ModalShell>
);

export default ConfirmDialog;
