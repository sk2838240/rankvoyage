/**
 * Admin screen-lock with HARDCODED credentials (shared across every browser —
 * not per-browser passcodes).
 *
 * NOTE: this is a screen lock for a browser-local CMS, not server-side
 * security — the credentials are bundled in the client build. To change them,
 * edit the two constants below and redeploy.
 */

export const ADMIN_USERNAME = 'admin';
export const ADMIN_PASSWORD = 'RankVoyage@2026';

const UNLOCK_KEY = 'rank_voyage_admin_unlocked_v2';

/** Verify the hardcoded credentials; on success, keep this browser signed in. */
export function verifyCredentials(username: string, password: string): boolean {
  if (username.trim() !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) return false;
  try {
    localStorage.setItem(UNLOCK_KEY, '1');
  } catch {
    // ignore storage errors
  }
  return true;
}

export function isAdminUnlocked(): boolean {
  try {
    return localStorage.getItem(UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export function lockAdmin(): void {
  try {
    localStorage.removeItem(UNLOCK_KEY);
  } catch {
    // ignore storage errors
  }
}