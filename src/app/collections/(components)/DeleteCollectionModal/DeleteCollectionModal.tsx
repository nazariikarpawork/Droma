"use client";
import React from "react";
import ConfirmDialog from "@/app/(components)/ConfirmDialog/ConfirmDialog";

interface DeleteCollectionModalProps {
  isOpen: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteCollectionModal: React.FC<DeleteCollectionModalProps> = ({
  isOpen,
  title,
  onCancel,
  onConfirm,
}) => (
  <ConfirmDialog
    isOpen={isOpen}
    title="Delete collection?"
    confirmLabel="Delete"
    tone="danger"
    onCancel={onCancel}
    onConfirm={onConfirm}
  >
    <p>
      <strong>{title}</strong> will be removed and runners will no longer see it in the app.
    </p>
    <p>The audio tracks themselves stay in your library.</p>
  </ConfirmDialog>
);

export default DeleteCollectionModal;
