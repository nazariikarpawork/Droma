/**
 * Credentials carried from the first registration step to the photo step, where
 * they are used to sign in before uploading the avatar.
 *
 * Held in memory only. They used to sit in localStorage as plaintext, and since
 * the photo step was the only place that removed them, they stayed in the
 * browser whenever registration was not finished. A client-side navigation keeps
 * this module alive; a reload drops it, and the photo step then sends the user to
 * log in — the account already exists by that point.
 */
type PendingRegistration = { email: string; password: string };

let pending: PendingRegistration | null = null;

export const setPendingRegistration = (credentials: PendingRegistration) => {
  pending = credentials;
};

export const getPendingRegistration = () => pending;

export const clearPendingRegistration = () => {
  pending = null;
};
