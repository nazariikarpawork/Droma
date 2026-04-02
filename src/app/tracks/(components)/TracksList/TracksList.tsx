"use client";
import React, { useState, useEffect } from "react";
import styles from "./TracksList.module.scss";
import { DotsButton, PlayAudio, StopAudio } from "@/app/(svg)/AllSvg";
import { useDispatch } from "react-redux/es/exports";
import { deleteAudioTrack, fetchAllAudioTracks } from "@/redux/audio/audio.slice";
import TrackPopUp from "../TrackPopUp/TrackPopUp";
import EditTrackModal from "../EditTrackModal/EditTrackModal";
import DeleteTrackModal from "../DeleteTrackModal/DeleteTrackModal";
import NoAudio from "../NoAudio/NoAudio";
import { inclineOptions, cadenceOptions } from "../../(constants)/trackOptions";
import { AppDispatch } from "@/redux/store";

type Relation = { title: string; _id: string } | null | undefined;

type Track = {
  _id: string;
  audioFile: string;
  createdAt: string;
  trackName: string;
  duration: string;
  // Optional since the backend stopped requiring them — a track may be keyed by
  // incline/cadence alone.
  pace_id?: Relation;
  intensity_id?: Relation;
  distance_id?: Relation;
  incline?: string;
  cadence?: string;
  part_number?: number;
  updatedAt: string;
  userId: string;
};

type AudioTrackListProps = {
  tracks: Track[];
};

const EMPTY = "—";

const labelFor = (options: { value: string; label: string }[], value?: string) =>
  options.find((option) => option.value === value)?.label || value || EMPTY;

/** Without one of these the app can never select the track during a run. */
const hasTrigger = (track: Track) =>
  Boolean(track.distance_id || track.incline || track.cadence || track.pace_id);

const TrackList: React.FC<AudioTrackListProps> = ({ tracks }) => {
  const [localTracks, setLocalTracks] = useState(tracks);

  useEffect(() => {
    setLocalTracks(tracks);
  }, [tracks]);

  const dispatch = useDispatch<AppDispatch>();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalTrackId, setModalTrackId] = useState<string | null>(null);
  // The actions menu is portalled to the body, so it needs the trigger's viewport rect.
  const [menuAnchor, setMenuAnchor] = useState<DOMRect | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioElements, setAudioElements] = useState<Map<string, HTMLAudioElement>>(new Map());

  const updateTrack = (trackId: string, updatedData: any) => {
    setLocalTracks((currentTracks) =>
      currentTracks.map((track) => {
        if (track._id !== trackId) return track;

        return {
          ...track,
          pace_id: updatedData.pace_id
            ? { _id: updatedData.pace_id, title: updatedData.paceTitle }
            : null,
          intensity_id: updatedData.intensity_id
            ? { _id: updatedData.intensity_id, title: updatedData.intensityTitle }
            : null,
          distance_id: updatedData.distance_id
            ? { _id: updatedData.distance_id, title: updatedData.distanceTitle }
            : null,
          incline: updatedData.incline,
          cadence: updatedData.cadence,
          part_number: updatedData.part_number,
        };
      })
    );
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

  const handleThreeDotsClick = (trackId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    setModalTrackId(trackId);
    setMenuAnchor(event.currentTarget.getBoundingClientRect());
    setShowPopup(true);
  };

  const handleDelete = (trackId: string) => {
    // Was `.then(setShowDeleteModal(false))`, which ran immediately and passed
    // undefined to then().
    dispatch(deleteAudioTrack(trackId)).then(() => {
      setShowDeleteModal(false);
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

  if (tracks == null) {
    return <div>Loading...</div>;
  }

  const activeTrack = tracks.find((track) => track._id === modalTrackId);

  return (
    <>
      {tracks.length === 0 ? (
        <NoAudio text="No audio with this name were found" showAddBtn={false} />
      ) : (
        <div className={styles.audioTrackList} onClick={() => setShowPopup(false)}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.stickyPlay}></th>
                  <th className={`${styles.stickyTitle} ${styles.headerTitle}`}>Track title</th>
                  <th>Duration</th>
                  <th>Distance</th>
                  <th>Incline</th>
                  <th>Cadence</th>
                  <th>Pace</th>
                  <th>Intensity</th>
                  <th className={styles.numeric}>Part</th>
                  <th className={styles.stickyActions}></th>
                </tr>
              </thead>
              <tbody>
                {localTracks.map((track, index) => {
                  const playable = hasTrigger(track);

                  return (
                    <tr key={track._id} className={index === 0 ? styles.firstTrackItem : ""}>
                      <td className={styles.stickyPlay}>
                        <button
                          className={styles.playButton}
                          onClick={() => togglePlay(track._id)}
                          aria-label={playingTrackId === track._id ? "Stop" : "Play"}
                        >
                          {playingTrackId === track._id ? <StopAudio /> : <PlayAudio />}
                        </button>
                      </td>
                      <td className={styles.stickyTitle}>
                        <span className={styles.nameCell}>
                          <span className={styles.trackName} title={track.trackName}>
                            {track.trackName}
                          </span>
                          {!playable && (
                            <span
                              className={styles.warningBadge}
                              title="No Distance, Incline, Cadence or Pace — this track will never play during a run."
                            >
                              No trigger
                            </span>
                          )}
                        </span>
                      </td>
                      <td>{track.duration || EMPTY}</td>
                      <td>{track.distance_id?.title || EMPTY}</td>
                      <td className={styles.capitalize}>
                        {track.incline ? labelFor(inclineOptions, track.incline) : EMPTY}
                      </td>
                      <td>{track.cadence ? labelFor(cadenceOptions, track.cadence) : EMPTY}</td>
                      <td>{track.pace_id?.title || EMPTY}</td>
                      <td>{track.intensity_id?.title || EMPTY}</td>
                      <td className={styles.numeric}>{track.part_number ?? EMPTY}</td>
                      <td
                        className={styles.stickyActions}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className={styles.dots}>
                          <button
                            className={styles.threeDotsButton}
                            onClick={(event) => handleThreeDotsClick(track._id, event)}
                            aria-label="Track actions"
                          >
                            <DotsButton />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showPopup && menuAnchor && modalTrackId && (
        <TrackPopUp
          anchor={menuAnchor}
          onEdit={() => {
            setShowEditModal(true);
            setShowPopup(false);
          }}
          onDelete={() => {
            setShowDeleteModal(true);
            setShowPopup(false);
          }}
          onClose={() => setShowPopup(false)}
        />
      )}

      <EditTrackModal
        isOpen={showEditModal}
        toggleModal={() => setShowEditModal(false)}
        trackId={modalTrackId ?? ""}
        initialPace={activeTrack?.pace_id?.title}
        initialIntensity={activeTrack?.intensity_id?.title}
        initialDistance={activeTrack?.distance_id?.title}
        initialIncline={activeTrack?.incline}
        initialCadence={activeTrack?.cadence}
        initialPartNumber={activeTrack?.part_number}
        onUpdate={updateTrack}
      />

      <DeleteTrackModal
        onDelete={handleDelete}
        isOpen={showDeleteModal}
        toggleModal={() => setShowDeleteModal(false)}
        trackId={modalTrackId ?? ""}
      />
    </>
  );
};

export default TrackList;
