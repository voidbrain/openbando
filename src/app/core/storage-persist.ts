/**
 * Asking the browser to keep the bandos, and telling the pilot when it may delete them anyway. Pure.
 */
export type Persistence = 'granted' | 'denied' | 'unsupported';

/**
 * Ask the browser to keep this site's data, unless it does already or was asked before (`asked`): then only read what it
 * holds to. A browser without the function is `unsupported`; a refusal, or an error, is `denied`.
 */
export async function requestPersistence(
  storage: Partial<Pick<StorageManager, 'persist' | 'persisted'>> | undefined,
  asked = false,
): Promise<Persistence> {
  if (typeof storage?.persist !== 'function') return 'unsupported';
  try {
    if (await storage.persisted?.()) return 'granted';
    return !asked && (await storage.persist()) ? 'granted' : 'denied';
  } catch {
    return 'denied';
  }
}

/** Safari, also the browsers on iPhone and iPad (all WebKit): Chrome, Firefox, Edge and Opera name themselves. */
export function isSafari(userAgent: string): boolean {
  return /Safari\//.test(userAgent) && !/Chrome\/|Chromium\/|Edg\/|OPR\/|Firefox\/|FxiOS\//.test(userAgent);
}

/** The notice for the Bandos panel, or null when there is nothing to say: what the browser may do, and the way out. */
export function persistAdvice(state: Persistence | null, safari: boolean): string | null {
  if (safari)
    return 'Safari may delete the data of a site you have not clicked or tapped for seven days, whatever it answers. Back up all (Bandos panel) and keep the file somewhere safe.';
  if (state === 'denied' || state === 'unsupported')
    return 'The browser may delete your bandos when it needs space, and has not promised to keep them. Back up all (Bandos panel) and keep the file somewhere safe.';
  return null;
}
