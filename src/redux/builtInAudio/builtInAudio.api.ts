import { API_URL } from "@/redux/api";

/** One built-in coaching prompt, as GET /builtInAudio returns it. */
export interface BuiltInAudioFile {
  path: string;
  label: string;
  size: number;
  updatedAt: string | null;
  isReplaced: boolean;
  replacedAt: string | null;
  /** Signed for an hour; reload the list for a fresh one. */
  url: string | null;
}

export interface BuiltInAudioCategory {
  key: string;
  title: string;
  description: string;
  files: BuiltInAudioFile[];
}

export interface BuiltInAudioList {
  canEdit: boolean;
  categories: BuiltInAudioCategory[];
}

const readError = async (response: Response) => {
  try {
    const body = await response.json();
    return body?.message || body?.error || `Request failed (${response.status})`;
  } catch {
    return `Request failed (${response.status})`;
  }
};

const request = async <T>(token: string, path: string, init: RequestInit = {}): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init.headers ?? {}) },
  });
  if (!response.ok) throw new Error(await readError(response));
  return response.json();
};

export const fetchBuiltInAudio = (token: string) => request<BuiltInAudioList>(token, "/builtInAudio");

// Some browsers report an empty type for .m4a; the backend goes by the type, so
// name it from the extension rather than have a valid file refused.
const withAudioType = (file: File) => {
  if (file.type) return file;
  const type = /\.m4a$/i.test(file.name) ? "audio/mp4" : /\.mp3$/i.test(file.name) ? "audio/mpeg" : "";
  return type ? new File([file], file.name, { type }) : file;
};

export const replaceBuiltInAudio = (token: string, path: string, file: File) => {
  const body = new FormData();
  body.append("path", path);
  body.append("audio", withAudioType(file));
  return request<{ file: BuiltInAudioFile }>(token, "/builtInAudio", { method: "PUT", body });
};

export const restoreBuiltInAudio = (token: string, path: string) =>
  request<{ file: BuiltInAudioFile }>(token, "/builtInAudio/restore", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path }),
  });
