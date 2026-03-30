"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./TracksList.module.scss";
import { DotsButton, PlayAudio, StopAudio, Info } from "@/app/(svg)/AllSvg";
import { useDispatch } from "react-redux/es/exports";
import {
  deleteAudioTrack,
  fetchAllAudioTracks,
} from "@/redux/audio/audio.slice";
import TrackPopUp from "../TrackPopUp/TrackPopUp";
import EditTrackModal from "../EditTrackModal/EditTrackModal";
import DeleteTrackModal from "../DeleteTrackModal/DeleteTrackModal";
import NoAudio from "../NoAudio/NoAudio";
import InfoPopUp from "../InfoPopUp/InfoPopUp";

type Track = {
  _id: string;
  audioFile: string;
  createdAt: string;
  trackName: string;
  duration: number;
  pace_id: { title: string; _id: string };
  intensity_id: { title: string; _id: string };
  distance_id: { title: string; _id: string };
  incline?: string;
  cadence?: string;
  part_number?: number;
  updatedAt: string;
  userId: string;
};

type AudioTrackListProps = {
  tracks: Track[];
};

const TrackList: React.FC<AudioTrackListProps> = ({ tracks }) => {
  const [localTracks, setLocalTracks] = useState(tracks);

  useEffect(() => {
    setLocalTracks(tracks);
  }, [tracks]);
  
  const dispatch = useDispatch();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalTrackId, setModalTrackId] = useState<string | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioElements, setAudioElements] = useState<
    Map<string, HTMLAudioElement>
  >(new Map());

  const [showInfoPopUp, setShowInfoPopUp] = useState(false);
  const [infoTrackId, setInfoTrackId] = useState<string | null>(null);

  const handleInfoClick = (trackId: string) => {
    setInfoTrackId(trackId);
    setShowInfoPopUp(true);
  };

  const updateTrack = (trackId, updatedData) => {
    setLocalTracks((currentTracks) => {
      return currentTracks.map((track) => {
        if (track._id === trackId) {
          return {
            ...track,
            pace_id: {
              ...track.pace_id,
              title: updatedData.paceTitle,
              _id: updatedData.pace_id,
            },
            intensity_id: {
              ...track.intensity_id,
              title: updatedData.intensityTitle,
              _id: updatedData.intensity_id,
            },
            distance_id: {
              ...track.distance_id,
              title: updatedData.distanceTitle,
              _id: updatedData.distance_id,
            },
            incline: updatedData.incline,
            cadence: updatedData.cadence,
            part_number: updatedData.part_number,
          };
        }
        return track;
      });
    });
  };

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
    dispatch(deleteAudioTrack(trackId))
      .then(setShowDeleteModal(false))
      .then(() => {
        dispatch(fetchAllAudioTracks());
      });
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
  }, [tracks, dispatch]);

  const truncateString = (str: string, num: number) => {
    if (str.length > num) {
      return str.slice(0, num) + "...";
    } else {
      return str;
    }
  };

  if (tracks == null) {
    return <div>Loading...</div>; 
  }

  return (
    <>
      {tracks.length === 0 ? (
        <NoAudio text="No audio with this name were found" showAddBtn={false} />
      ) : (
        <div
          className={styles.audioTrackList}
          onClick={() => {
            setShowPopup(false), setShowInfoPopUp(false);
          }}
        >
          <table>
            <thead>
              <tr>
                <th></th>
                <th className={styles.headerTitle}>Track title</th>
                <th className={styles.headerDuration}>Duration</th>
                <th className={styles.headerPace}>Pace</th>
                <th className={styles.headerIntensity}>Intensity</th>
                <th className={styles.headerDistance}>Distance</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* {tracks.map((track, index) => ( */}
              {localTracks.map((track, index) => (
                <tr
                  key={track._id}
                  className={`${index === 0 ? styles.firstTrackItem : ""}`}
                >
                  <td>
                    <button
                      className={styles.playButton}
                      onClick={() => togglePlay(track._id)}
                    >
                      {playingTrackId === track._id ? (
                        <StopAudio />
                      ) : (
                        <PlayAudio />
                      )}
                    </button>
                  </td>
                  <td>{truncateString(track.trackName, 14)}</td>
                  <td>{track.duration}</td>

                  <td>{track.pace_id.title}</td>
                  <td>{track.intensity_id.title}</td>
                  <td>{track.distance_id.title}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className={styles.dots}>
                      <div className={styles.iconContainer}>
                        <button
                          className={styles.infoIcon}
                          onClick={() => handleInfoClick(track._id)}
                        >
                          <Info />
                        </button>
                        {showInfoPopUp && infoTrackId === track._id && (
                          <InfoPopUp
                            pace={track.pace_id.title}
                            intensity={track.intensity_id.title}
                            distance={track.distance_id.title}
                            incline={track.incline}
                            cadence={track.cadence}
                            partNumber={track.part_number}
                            onClose={() => setShowInfoPopUp(false)}
                            lastElements={tracks.length - index <= 3}
                          />
                        )}
                        <button
                          className={styles.threeDotsButton}
                          onClick={() => handleThreeDotsClick(track._id)}
                        >
                          <DotsButton />
                        </button>
                      </div>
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
                          lastElement={index === tracks.length - 1}
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <EditTrackModal
        isOpen={showEditModal}
        toggleModal={() => setShowEditModal(false)}
        trackId={modalTrackId}
        initialPace={
          tracks.find((track) => track._id === modalTrackId)?.pace_id.title
        }
        initialIntensity={
          tracks.find((track) => track._id === modalTrackId)?.intensity_id.title
        }
        initialDistance={
          tracks.find((track) => track._id === modalTrackId)?.distance_id.title
        }
        initialIncline={
          tracks.find((track) => track._id === modalTrackId)?.incline
        }
        initialCadence={
          tracks.find((track) => track._id === modalTrackId)?.cadence
        }
        initialPartNumber={
          tracks.find((track) => track._id === modalTrackId)?.part_number
        }
        onUpdate={updateTrack}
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
