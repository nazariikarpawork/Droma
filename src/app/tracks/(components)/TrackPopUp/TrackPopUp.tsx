"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Delete, EditIcon } from "@/app/(svg)/AllSvg";
import styles from "./TrackPopUp.module.scss";

interface TrackPopUpProps {
  /** Viewport rect of the button that opened the menu. */
  anchor: DOMRect;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const MENU_WIDTH = 148;
const GAP = 6;

/**
 * Rendered into document.body rather than into the row.
 *
 * The tracks table scrolls horizontally, and a scroll container clips absolutely
 * positioned children on both axes — anchored inside the row, the menu was cut off
 * at the table edge. Portalling it out and positioning against the button's
 * viewport rect keeps it visible regardless of scroll position.
 */
const TrackPopUp: React.FC<TrackPopUpProps> = ({ anchor, onEdit, onDelete, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({
    top: anchor.bottom + GAP,
    left: Math.max(8, anchor.right - MENU_WIDTH),
  });

  // Flip above the button when there is not enough room below.
  useLayoutEffect(() => {
    const height = menuRef.current?.offsetHeight ?? 0;
    const overflowsBottom = anchor.bottom + GAP + height > window.innerHeight;

    setPosition({
      top: overflowsBottom ? anchor.top - GAP - height : anchor.bottom + GAP,
      left: Math.max(8, anchor.right - MENU_WIDTH),
    });
  }, [anchor]);

  // Viewport-pinned coordinates go stale as soon as anything scrolls, so close
  // rather than try to follow the button.
  useEffect(() => {
    const close = () => onClose();
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={menuRef}
        className={styles.menu}
        style={{ top: position.top, left: position.left, width: MENU_WIDTH }}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={styles.editBtn} onClick={onEdit}>
          <EditIcon /> Edit
        </button>
        <button type="button" className={styles.deleteBtn} onClick={onDelete}>
          <Delete /> Delete
        </button>
      </div>
    </div>,
    document.body
  );
};

export default TrackPopUp;
