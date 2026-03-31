"use client";
import React from "react";
import Modal from "react-modal";
import styles from "./ModalShell.module.scss";

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  /** Pinned action row. Stays visible while the body scrolls. */
  footer?: React.ReactNode;
  /** Drop body padding when the content manages its own (e.g. a full-bleed list). */
  flushBody?: boolean;
  children: React.ReactNode;
}

/**
 * Shared modal chrome: pinned header and footer with a single scrolling body.
 *
 * The older modals in this app style react-modal's content box directly, which
 * leaves the whole dialog scrolling — so a long form pushes its own submit button
 * out of view, and any inner scroll area creates a second, competing scrollbar.
 * Capping the height here and letting only `.body` scroll avoids both.
 */
const ModalShell: React.FC<ModalShellProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  size = "md",
  footer,
  flushBody,
  children,
}) => (
  <Modal
    isOpen={isOpen}
    onRequestClose={onClose}
    contentLabel={title}
    ariaHideApp={false}
    closeTimeoutMS={180}
    className={{
      base: `${styles.modal} ${styles[size]}`,
      afterOpen: styles.modalAfterOpen,
      beforeClose: styles.modalBeforeClose,
    }}
    overlayClassName={{
      base: styles.overlay,
      afterOpen: styles.overlayAfterOpen,
      beforeClose: styles.overlayBeforeClose,
    }}
  >
    <div className={styles.header}>
      <div className={styles.headerText}>
        <h2 className={styles.title}>{title}</h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>

    <div className={`${styles.body} ${flushBody ? styles.bodyFlush : ""}`}>{children}</div>

    {footer && <div className={styles.footer}>{footer}</div>}
  </Modal>
);

export default ModalShell;
