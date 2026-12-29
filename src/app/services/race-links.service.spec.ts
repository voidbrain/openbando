import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RaceLinksService } from './race-links.service';

describe('RaceLinksService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

  it('keeps room tokens out of every request URL and out of localStorage during join and publish', async () => {
    const token = 'secret-relay-token-0123456789';
    const calls: { url: string; headers: Headers }[] = [];
    let closeStream!: () => void;
    let streamOpened!: () => void;
    const opened = new Promise<void>((resolve) => {
      streamOpened = resolve;
    });

    const fetchSpy = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      calls.push({ url, headers: new Headers(init?.headers) });
      if (init?.method === 'POST') return new Response(null, { status: 204 });
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          closeStream = () => controller.close();
          streamOpened();
        },
      });
      return new Response(body, { status: 200 });
    });
    vi.stubGlobal('fetch', fetchSpy);
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    const links = TestBed.inject(RaceLinksService);
    const joining = links.join('http://127.0.0.1:8787', 'room-1', token);
    await opened;
    await vi.waitFor(() => expect(links.joined()).toBe(true));

    await links.publish();
    closeStream();
    await joining;

    expect(fetchSpy).toHaveBeenCalledTimes(2);
    for (const call of calls) {
      expect(call.url).not.toContain(token);
      expect(call.url).not.toContain(encodeURIComponent(token));
      const parsed = new URL(call.url);
      for (const [k, v] of parsed.searchParams.entries()) {
        expect(k.toLowerCase()).not.toContain('token');
        expect(v).not.toContain(token);
      }
      expect(call.headers.get('Authorization')).toBe(`Bearer ${token}`);
    }

    for (const [k, v] of setItemSpy.mock.calls) {
      expect(`${k}:${v}`).not.toContain(token);
    }
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      expect(key).not.toContain(token);
      expect(localStorage.getItem(key) ?? '').not.toContain(token);
    }
  });
});
