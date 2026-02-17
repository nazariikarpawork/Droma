"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./TracksList.module.scss";
import { DotsButton, PlayAudio, StopAudio } from "@/app/(svg)/AllSvg";
import { useDispatch } from "react-redux/es/exports";
import { deleteAudioTrack } from "@/redux/audio/audio.slice";
import TrackPopUp from "../TrackPopUp/TrackPopUp";
import EditTrackModal from "../EditTrackModal/EditTrackModal";
import DeleteTrackModal from "../DeleteTrackModal/DeleteTrackModal";
import NoAudio from "../NoAudio/NoAudio";

type Track = {
  _id: string;
  audioFile: string;
  createdAt: string;
  distanceTitle: string;
  intensityTitle: string;
  paceTitle: string;
  updatedAt: string;
  userId: string;
};

type AudioTrackListProps = {
  tracks: Track[];
};

const TrackList: React.FC<AudioTrackListProps> = ({ tracks }) => {
  const dispatch = useDispatch();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalTrackId, setModalTrackId] = useState<string | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioElements, setAudioElements] = useState<
    Map<string, HTMLAudioElement>
  >(new Map());

  const popupRef = useRef(null);

  const togglePlay = (trackId: string) => {
    const currentAudio = audioElements.get(trackId);
    if (!currentAudio) return;
    if (playingTrackId === trackId) {
      currentAudio.pause();
      setPlayingTrackId(null);
    } else {
      if (playingTrackId) {
        audioElements.get(playingTrackId)?.pause();
      }
      currentAudio.play();
      setPlayingTrackId(trackId);
    }
  };

  const handleThreeDotsClick = (trackId: string) => {
    setModalTrackId(trackId);
    setShowPopup(true);
  };

  const handleDelete = (trackId: string) => {
    dispatch(deleteAudioTrack(trackId));
    setShowDeleteModal(false);
  };

  useEffect(() => {
    const newAudioElements = new Map();
    tracks.forEach((track) => {
      newAudioElements.set(track._id, new Audio(track.audioFile));
    });
    setAudioElements(newAudioElements);

    return () => {
      newAudioElements.forEach((audio) => {
        audio.pause();
      });
    };
  }, [tracks]);

  const truncateString = (str: string, num: number) => {
    if (str.length > num) {
      return str.slice(0, num) + "...";
    } else {
      return str;
    }
  };

  return (
    <>
      {tracks.length === 0 ? (
        <NoAudio text="No audio with this name were found" showAddBtn={false} />
      ) : (
        <div className={styles.audioTrackList}>
          <div className={styles.audioTrackListHeader}>
            <div></div>
            <div className={styles.headerTitle}>Track title</div>
            <div className={styles.headerDuration}>Duration</div>
            <div className={styles.headerPace}>Pace</div>
            <div className={styles.headerIntensity}>Intensity</div>
            <div className={styles.headerDistance}>Distance</div>
          </div>
          {tracks.map((track, index) => (
            <div
              key={track._id}
              className={`${styles.audioTrackItem} ${
                index === 0 ? styles.firstTrackItem : ""
              }`}
            >
              <button
                className={styles.playButton}
                onClick={() => togglePlay(track._id)}
              >
                {playingTrackId === track._id ? <StopAudio /> : <PlayAudio />}
              </button>
              <div className={styles.details}>
                <div className={styles.title}>
                  {truncateString(track.trackName, 20)}
                </div>
                <div className={styles.duration}>{track.duration}</div>
                <div className={styles.pace}>{track.paceTitle}</div>
                <div className={styles.intensity}>{track.intensityTitle}</div>
                <div className={styles.distance}>{track.distanceTitle}</div>
                <div className={styles.dots}>
                  <div className={styles.popUpBox}>
                    {showPopup && modalTrackId === track._id && (
                      <TrackPopUp
                        onEdit={() => {
                          setShowEditModal(true);
                          setModalTrackId(track._id);
                          setShowPopup(false);
                        }}
                        onDelete={() => {
                          setShowDeleteModal(true);
                          setShowPopup(false);
                        }}
                        onClose={() => setShowPopup(false)}
                      />
                    )}
                  </div>
                  <button
                    className={styles.threeDotsButton}
                    onClick={() => handleThreeDotsClick(track._id)}
                  >
                    <DotsButton />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <EditTrackModal
        isOpen={showEditModal}
        toggleModal={() => setShowEditModal(false)}
        trackId={modalTrackId}
      />
      <DeleteTrackModal
        onDelete={handleDelete}
        isOpen={showDeleteModal}
        toggleModal={() => setShowDeleteModal(false)}
        trackId={modalTrackId}
      />
    </>
  );
};

export default TrackList;
