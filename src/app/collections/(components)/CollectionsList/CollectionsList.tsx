"use client";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./CollectionsList.module.scss";
import CollectionModal from "../CollectionModal/CollectionModal";
import DeleteCollectionModal from "../DeleteCollectionModal/DeleteCollectionModal";
import { deleteAudioCollection } from "@/redux/audioCollection/audioCollection.slice";
import { AppDispatch } from "@/redux/store";

interface Collection {
  id: string;
  title: string;
  description: string;
  published: boolean;
  trackCount: number;
  playableTrackCount: number;
  totalDurationSeconds: number;
}

const formatDuration = (seconds: number): string => {
  if (!seconds) return "—";
  const minutes = Math.round(seconds / 60);
  return minutes < 1 ? "<1 min" : `${minutes} min`;
};

const CollectionsList: React.FC<{ collections: Collection[] }> = ({ collections }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [editing, setEditing] = useState<Collection | null>(null);
  const [deleting, setDeleting] = useState<Collection | null>(null);

  const handleDelete = async () => {
    if (!deleting) return;
    await dispatch(deleteAudioCollection(deleting.id));
    setDeleting(null);
  };

  return (
    <div className={styles.list}>
      {collections.map((collection) => (
        <div className={styles.card} key={collection.id}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>{collection.title}</h3>
            {!collection.published && <span className={styles.draftBadge}>Hidden</span>}
          </div>

          {collection.description && (
            <p className={styles.cardDescription}>{collection.description}</p>
          )}

          <div className={styles.metaRow}>
            <span>{collection.trackCount} tracks</span>
            <span>{formatDuration(collection.totalDurationSeconds)}</span>
          </div>

          {collection.playableTrackCount < collection.trackCount && (
            <p className={styles.warning}>
              {collection.trackCount - collection.playableTrackCount} track(s) have no trigger
              tag and will never play.
            </p>
          )}

          <div className={styles.actions}>
            <button type="button" className={styles.editButton} onClick={() => setEditing(collection)}>
              Edit
            </button>
            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => setDeleting(collection)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <CollectionModal
        isOpen={Boolean(editing)}
        toggleModal={() => setEditing(null)}
        collection={editing}
      />
      <DeleteCollectionModal
        isOpen={Boolean(deleting)}
        title={deleting?.title ?? ""}
        onCancel={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default CollectionsList;
