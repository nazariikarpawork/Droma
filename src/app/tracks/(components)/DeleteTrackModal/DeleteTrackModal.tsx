"use client";
import React from "react";
import { useDispatch } from "react-redux";
import { fetchAllAudioTracks } from "@/redux/audio/audio.slice";
import ConfirmDialog from "@/app/(components)/ConfirmDialog/ConfirmDialog";
import { AppDispatch } from "@/redux/store";

interface DeleteTrackModalProps {
  isOpen: boolean;
  toggleModal: () => void;
  trackId: string;
  onDelete: (trackId: string) => void;
}

const DeleteTrackModal: React.FC<DeleteTrackModalProps> = ({
  isOpen,
  toggleModal,
  trackId,
  onDelete,
}) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    if (trackId) {
      onDelete(trackId);
      toggleModal();
      dispatch(fetchAllAudioTracks());
    }
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      title="Delete audio track?"
      confirmLabel="Delete"
      tone="danger"
      onCancel={toggleModal}
      onConfirm={handleDelete}
    >
      <p>This track will be removed from your library.</p>
      <p>Any collection or plan day using it will lose that cue.</p>
    </ConfirmDialog>
  );
};

export default DeleteTrackModal;
