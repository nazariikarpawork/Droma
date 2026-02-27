'use client';
import React from 'react';
import styles from './AudioList.module.scss'; // Adjust the path as necessary
import { CloseIcon } from "@/app/(svg)/AllSvg"; // Adjust the import path as necessary
import ShortenedText from "@/app/(components)/ShortenedText/ShortenedText"; // Adjust the import path as necessary
import { useDispatch } from 'react-redux';
import { deleteAudioForDay } from "@/redux/program/program.slice"; // Adjust the import path as necessary

const AudioList = ({ audioTracks, programId, weekNumber, dayName }) => {
  const dispatch = useDispatch();

  const handleDeleteAudio = (event, audioId) => {
    // event.stopPropagation(); // Prevent event bubbling
    console.log("Deleting audio: ", audioId); // This log can be removed or adjusted as necessary
    const audioData = {
      week: weekNumber,
      programId,
      week_day: dayName,
      audio_ids: [audioId],
    };

    dispatch(deleteAudioForDay(audioData));
  };

  return (
    <div className={styles.audioTracksList}>
      {audioTracks.map((audioTrack) => (
        <div className={styles.audioList}  >
          <ShortenedText title={audioTrack.trackName} maxLength={10} />
          <span onClick={(event) => handleDeleteAudio(event, audioTrack.id)} >
          <CloseIcon />
          </span>
        </div>
      ))}
    </div>
  );
};

export default AudioList;
