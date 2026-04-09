"use client";
import React, { useEffect, useState } from "react";
import styles from "./AudioList.module.scss";
import { CloseIcon } from "@/app/(svg)/AllSvg";
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText";
import { useAppDispatch } from "@/redux/hooks";
import { deleteAudioForDay } from "@/redux/program/program.slice";
import type { ProgramAudioTrack } from "@/redux/program/program.slice";

interface AudioListProps {
  audioTracks: ProgramAudioTrack[];
  programId: string;
  weekNumber: number;
  dayName: string;
  onDeleteTrack: (audioId: string) => void;
}

const AudioList = ({
  audioTracks,
  programId,
  weekNumber,
  dayName,
  onDeleteTrack,
}: AudioListProps) => {
  const dispatch = useAppDispatch();

  const [tracks, setTracks] = useState(audioTracks);
  useEffect(() => {
    setTracks(audioTracks);
  }, [audioTracks]);

  const handleDeleteAudio = (
    event: React.MouseEvent<HTMLSpanElement>,
    audioId: string
  ) => {
    event.stopPropagation();
    onDeleteTrack(audioId);
    const audioData = {
      week: weekNumber,
      programId,
      week_day: dayName,
      audio_ids: [audioId],
    };
    setTracks(tracks.filter((track) => track.id !== audioId));

    dispatch(deleteAudioForDay(audioData));
  };

  return (
    <div className={styles.audioTracksList}>
      {tracks?.map((audioTrack) => (
        <div key={audioTrack.id} className={styles.audioItem}>
          {/* Short enough not to be cut at 10 characters. */}
          <ShortenedText title={audioTrack.trackName ?? "(deleted)"} maxLength={10} />
          <span
            className={styles.closeIcon}
            onClick={(event) => handleDeleteAudio(event, audioTrack.id)}
          >
            <CloseIcon />
          </span>
        </div>
      ))}
    </div>
  );
};

export default AudioList;
