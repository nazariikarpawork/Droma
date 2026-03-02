'use client';
import React, { useState } from 'react';
import styles from './AudioList.module.scss'; 
import { CloseIcon } from "@/app/(svg)/AllSvg";
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText"; 
import { useDispatch } from 'react-redux';
import { deleteAudioForDay } from "@/redux/program/program.slice";

const AudioList = ({ audioTracks, programId, weekNumber, dayName }) => {
  const dispatch = useDispatch();

  const [tracks, setTracks] = useState(audioTracks);

  const handleDeleteAudio = (event, audioId) => {
    event.stopPropagation(); 
    console.log("Deleting audio: ", audioId); 
    const audioData = {
      week: weekNumber,
      programId,
      week_day: dayName,
      audio_ids: [audioId],
    };

    dispatch(deleteAudioForDay(audioData));

    setTracks(tracks.filter((track: { id: any; }) => track.id !== audioId));
  };

  return (
    <div className={styles.audioTracksList}>
      {tracks.map((audioTrack) => (
        <div key={audioTrack.id} className={styles.audioItem}>
          <ShortenedText title={audioTrack.trackName} maxLength={15} />
          <span className={styles.closeIcon} onClick={(event) => handleDeleteAudio(event, audioTrack.id)}>
            <CloseIcon />
          </span>
        </div>
      ))}
    </div>
  );
};

export default AudioList;