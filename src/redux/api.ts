/**
 * Backend base URL. Set NEXT_PUBLIC_API_URL to point the dashboard at another
 * backend — a local or staging one — without editing every slice; production
 * keeps working with it unset. Next inlines NEXT_PUBLIC_* at build time, so a
 * change needs a rebuild.
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://backend-wn2t.onrender.com/api";
