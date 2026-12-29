import { describe, expect, it } from 'vitest';
import { isSafari, persistAdvice, requestPersistence } from './storage-persist';

const SAFARI =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15';
const IPHONE_CHROME =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0 Mobile/15E148 Safari/604.1';
const CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

describe('asking the browser to keep the data', () => {
  it('reports a yes, asking once', async () => {
    let asked = 0;
    const storage = { persist: async () => (asked++, true) };
    expect(await requestPersistence(storage)).toBe('granted');
    expect(asked).toBe(1);
  });
  it('reports a no, and a refusal that throws', async () => {
    expect(await requestPersistence({ persist: async () => false })).toBe('denied');
    expect(
      await requestPersistence({
        persist: async () => {
          throw new Error('blocked');
        },
      }),
    ).toBe('denied');
  });
  it('does not ask again once asked: it reads what the browser holds to', async () => {
    const never = async (): Promise<boolean> => {
      throw new Error('asked again');
    };
    expect(await requestPersistence({ persist: never, persisted: async () => true }, true)).toBe('granted');
    expect(await requestPersistence({ persist: never, persisted: async () => false }, true)).toBe('denied');
  });
  it('does not ask a browser that already keeps the data', async () => {
    let asked = 0;
    const storage = { persist: async () => (asked++, true), persisted: async () => true };
    expect(await requestPersistence(storage)).toBe('granted');
    expect(asked).toBe(0);
  });
  it('reports a browser without the function', async () => {
    expect(await requestPersistence(undefined)).toBe('unsupported');
    expect(await requestPersistence({} as never)).toBe('unsupported');
  });
});

describe('the warning about deletion', () => {
  it('knows Safari, also on iPhone, and not Chrome', () => {
    expect(isSafari(SAFARI)).toBe(true);
    expect(isSafari(IPHONE_CHROME)).toBe(true);
    expect(isSafari(CHROME)).toBe(false);
  });
  it('says nothing when the browser agreed and it is not Safari', () => {
    expect(persistAdvice('granted', false)).toBeNull();
    expect(persistAdvice(null, false)).toBeNull();
  });
  it('warns and points to a backup when the browser said no or cannot', () => {
    for (const s of ['denied', 'unsupported'] as const) expect(persistAdvice(s, false)).toContain('Back up all');
    expect(persistAdvice('denied', false)).toContain('may delete');
  });
  it('names the seven days on Safari whatever the answer', () => {
    for (const s of ['granted', 'denied', 'unsupported', null] as const) {
      const a = persistAdvice(s, true);
      expect(a).toContain('seven days');
      expect(a).toContain('Back up all');
    }
  });
});
