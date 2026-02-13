"use client"
import React from 'react';

type Track = {
  _id: string;
  audioFile: string;
  createdAt: string;
  distance_id: string;
  intensity_id: string;
  pace_id: string;
  updatedAt: string;
  userId: string;
};

type AudioTrackListProps = {
  tracks: Track[];
};

const AudioTrackList: React.FC<AudioTrackListProps> = ({ tracks }) => {

  const playAudio = (audioUrl: string) => {
    const audio = new Audio(audioUrl);
    audio.play();
  };


  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className='audio-track-list'>
     {tracks && tracks.length > 0 ? (
  tracks.map((track, index) => (
    <div key={track._id} className='audio-track-item'>
      <button className='play-button' onClick={() => playAudio(track.audioFile)}>

        Play
      </button>
      <div className='track-details'>
        <div className='track-title'>Track {index + 1}</div>
        <div className='track-date'>Created on: {formatDate(track.createdAt)}</div>
      </div>
    </div>
  ))
) : (
  <div>No tracks available.</div>
)}

    </div>
  );
};

export default AudioTrackList;
