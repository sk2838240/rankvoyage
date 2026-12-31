/**
 * Browser-local admin passcode gate (screen lock only — not server security).
 *
 * Mirrors the online Rank Voyage admin: the first visit creates a passcode
 * that locks the editor in this browser; later visits ask for it. The passcode
 * hash lives in localStorage; the unlocked flag lives in sessionStorage so a
 * new browser session requires the passcode again.
 */

const PASSCODE_KEY = 'rank_voyage_admin_passcode_v1';
const UNLOCK_KEY = 'rank_voyage_admin_unlocked_v1';

/** Lightweight non-cryptographic hash — this is a screen lock, not auth. */
function hashPasscode(code: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < code.length; i++) {
    const ch = code.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

export function isPasscodeConfigured(): boolean {
  try {
    return Boolean(localStorage.getItem(PASSCODE_KEY));
  } catch {
    return false;
  }
}

export function createPasscode(code: string): boolean {
  if (code.trim().length < 6) return false;
  try {
    localStorage.setItem(PASSCODE_KEY, hashPasscode(code));
    sessionStorage.setItem(UNLOCK_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

export function verifyPasscode(code: string): boolean {
  try {
    const stored = localStorage.getItem(PASSCODE_KEY);
    if (!stored) return false;
    if (hashPasscode(code) !== stored) return false;
    sessionStorage.setItem(UNLOCK_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

export function changePasscode(currentCode: string, newCode: string): boolean {
  if (!verifyPasscode(currentCode)) return false;
  if (newCode.trim().length < 6) return false;
  try {
    localStorage.setItem(PASSCODE_KEY, hashPasscode(newCode));
    return true;
  } catch {
    return false;
  }
}

export function isAdminUnlocked(): boolean {
  try {
    if (!isPasscodeConfigured()) return false;
    return sessionStorage.getItem(UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export function lockAdmin(): void {
  try {
    sessionStorage.removeItem(UNLOCK_KEY);
  } catch {
    // ignore storage errors
  }
}