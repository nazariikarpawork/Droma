"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { NextPage } from "next";
import { useAppSelector } from "@/redux/hooks";
import { PageContentLoader, PageIntro } from "../(components)/index";
import {
  BuiltInAudioFile,
  BuiltInAudioList,
  fetchBuiltInAudio,
  replaceBuiltInAudio,
  restoreBuiltInAudio,
} from "@/redux/builtInAudio/builtInAudio.api";
import ConfirmDialog from "../(components)/ConfirmDialog/ConfirmDialog";
import styles from "./BuiltInAudio.module.scss";

type PendingAction =
  | { kind: "replace"; file: BuiltInAudioFile; upload: File }
  | { kind: "restore"; file: BuiltInAudioFile };

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";

interface PromptRowProps {
  file: BuiltInAudioFile;
  canEdit: boolean;
  busy: boolean;
  onReplace: (file: BuiltInAudioFile, upload: File) => void;
  onRestore: (file: BuiltInAudioFile) => void;
  onExpired: () => void;
}

const PromptRow: React.FC<PromptRowProps> = ({ file, canEdit, busy, onReplace, onRestore, onExpired }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <li className={styles.row}>
      <div className={styles.rowInfo}>
        <span className={styles.rowLabel}>{file.label}</span>
        {file.isReplaced && (
          <span className={styles.badge}>
            Replaced{file.replacedAt ? ` ${formatDate(file.replacedAt)}` : ""}
          </span>
        )}
      </div>

      {file.url ? (
        // key: a replaced file comes back with a new URL; remount so the player drops the old audio.
        <audio key={file.url} className={styles.player} controls preload="none" src={file.url} onError={onExpired} />
      ) : (
        <span className={styles.muted}>Unavailable</span>
      )}

      {canEdit && (
        <div className={styles.rowActions}>
          <input
            ref={inputRef}
            type="file"
            accept=".mp3,.m4a,audio/mpeg,audio/mp4,audio/x-m4a"
            hidden
            onChange={(event) => {
              const upload = event.target.files?.[0];
              event.target.value = "";
              if (upload) onReplace(file, upload);
            }}
          />
          <button className={styles.primaryButton} disabled={busy} onClick={() => inputRef.current?.click()}>
            {busy ? "Saving…" : "Replace"}
          </button>
          {file.isReplaced && (
            <button className={styles.secondaryButton} disabled={busy} onClick={() => onRestore(file)}>
              Restore original
            </button>
          )}
        </div>
      )}
    </li>
  );
};

const BuiltInAudioPage: NextPage = () => {
  const token = useAppSelector((state) => state.user.userInfo?.token);
  const [data, setData] = useState<BuiltInAudioList | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyPath, setBusyPath] = useState<string | null>(null);
  const [pending, setPending] = useState<PendingAction | null>(null);
  const reloadedForExpiry = useRef(false);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      setData(await fetchBuiltInAudio(token));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the built-in audio");
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const updateFile = (updated: BuiltInAudioFile) =>
    setData((current) =>
      current && {
        ...current,
        categories: current.categories.map((category) => ({
          ...category,
          files: category.files.map((file) => (file.path === updated.path ? updated : file)),
        })),
      },
    );

  const run = async (file: BuiltInAudioFile, action: () => Promise<{ file: BuiltInAudioFile }>, done: string) => {
    setBusyPath(file.path);
    setNotice("");
    setError("");
    try {
      updateFile((await action()).file);
      setNotice(done);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusyPath(null);
    }
  };

  const handleReplace = (file: BuiltInAudioFile, upload: File) => {
    if (upload.size > MAX_UPLOAD_BYTES) {
      setNotice("");
      setError("That file is over 20 MB. Please upload a shorter clip.");
      return;
    }
    setPending({ kind: "replace", file, upload });
  };

  // "#2" alone says nothing in a dialog or a message; name the group with it.
  const nameOf = (file: BuiltInAudioFile) => {
    const category = data?.categories.find((c) => c.files.some((f) => f.path === file.path));
    return category ? `${category.title} ${file.label}` : file.label;
  };

  const confirmPending = () => {
    const action = pending;
    setPending(null);
    if (!token || !action) return;
    const { file } = action;
    if (action.kind === "replace") {
      run(file, () => replaceBuiltInAudio(token, file.path, action.upload), `"${nameOf(file)}" replaced.`);
    } else {
      run(file, () => restoreBuiltInAudio(token, file.path), `"${nameOf(file)}" restored.`);
    }
  };

  // Player URLs are signed for an hour; a page left open longer gets fresh ones
  // on the first failed play rather than a dead player.
  const handleExpired = () => {
    if (reloadedForExpiry.current) return;
    reloadedForExpiry.current = true;
    load().finally(() => {
      reloadedForExpiry.current = false;
    });
  };

  if (!data && !error) return <PageContentLoader />;

  const total = data?.categories.reduce((sum, category) => sum + category.files.length, 0);

  return (
    <>
      <PageIntro
        num="06"
        kicker={`${total ?? 0} prompts`}
        title="Built-in Coaching"
      />
      <p className={styles.intro}>
        These are the AI coaching prompts runners hear when they choose built-in coaching, or when no coach audio
        covers a moment of the run. {data?.canEdit
          ? "Replacing a file changes it for every runner from their next prompt; the original is kept and can be restored."
          : "You can listen to them here; only the app owner can replace them."}
      </p>

      {notice && <p className={styles.notice}>{notice}</p>}
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.categories}>
        {data?.categories.map((category) => (
          <section key={category.key} className={styles.card}>
            <h3 className={styles.cardTitle}>{category.title}</h3>
            <p className={styles.muted}>{category.description}</p>
            {category.files.length ? (
              <ul className={styles.rows}>
                {category.files.map((file) => (
                  <PromptRow
                    key={file.path}
                    file={file}
                    canEdit={data.canEdit}
                    busy={busyPath === file.path}
                    onReplace={handleReplace}
                    onRestore={(file) => setPending({ kind: "restore", file })}
                    onExpired={handleExpired}
                  />
                ))}
              </ul>
            ) : (
              <p className={styles.muted}>No audio in this group.</p>
            )}
          </section>
        ))}
      </div>

      <ConfirmDialog
        isOpen={pending !== null}
        title={pending?.kind === "restore" ? "Restore original audio?" : "Replace built-in audio?"}
        confirmLabel={pending?.kind === "restore" ? "Restore" : "Replace"}
        onCancel={() => setPending(null)}
        onConfirm={confirmPending}
      >
        {pending?.kind === "replace" && (
          <p>
            Replace &quot;{nameOf(pending.file)}&quot; with {pending.upload.name}? Every runner
            will hear the new audio. The original is kept and can be restored.
          </p>
        )}
        {pending?.kind === "restore" && <p>Put the original audio back for &quot;{nameOf(pending.file)}&quot;?</p>}
      </ConfirmDialog>
    </>
  );
};

export default BuiltInAudioPage;
