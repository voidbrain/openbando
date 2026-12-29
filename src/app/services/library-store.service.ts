import { Service, signal } from '@angular/core';
import { storageProblem, type StorageProblem } from '../core/storage-errors';
import { requestPersistence, type Persistence } from '../core/storage-persist';

/** What the library keeps: bandos, the pilot's own blocks, the cached online catalogue, and small bookkeeping values. */
export type Collection = 'sites' | 'blocks' | 'catalog' | 'meta';
/** In `meta`: the browser was asked to keep the data. */
const ASKED = 'asked-to-keep';
const COLLECTIONS: readonly Collection[] = ['sites', 'blocks', 'catalog', 'meta'];
const DB = 'abando-library';
const LS = 'abando-lib/';

/**
 * The local library store. In the browser it is IndexedDB (bandos with terrain, thumbnails and the catalogue do not fit
 * in localStorage), mirrored in memory so every read is synchronous; {@link init} loads it before the app starts. Where
 * IndexedDB is missing (tests, some private windows) it falls back to localStorage, loaded at once.
 */
@Service()
export class LibraryStore {
  private readonly mem = new Map<Collection, Map<string, unknown>>(COLLECTIONS.map((c) => [c, new Map()]));
  private db: IDBDatabase | null = null;
  /** Bumped on every write: computed views of the library re-evaluate. */
  readonly revision = signal(0);
  /**
   * Where the library lives and whether writes are failing: `memory` = the browser keeps nothing (private window,
   * storage blocked); `failed` counts writes that did not reach the disk this visit, `problem` is the last kind.
   */
  readonly health = signal<{ mode: 'indexeddb' | 'local' | 'memory'; failed: number; problem: StorageProblem | null }>({
    mode: 'local',
    failed: 0,
    problem: null,
  });
  /** The browser's answer to "keep this data", asked once after the first saved bando; null until then. */
  readonly persistence = signal<Persistence | null>(null);
  private asked = false;
  private ready: Promise<void> | null = null;

  constructor() {
    if (typeof indexedDB === 'undefined') this.loadLocal();
  }

  /** Open the database and load it into memory (once). The app waits for this before it starts. */
  init(): Promise<void> {
    if (typeof indexedDB === 'undefined') return Promise.resolve();
    this.ready ??= this.open().then(
      async (db) => {
        this.db = db;
        this.health.update((h) => ({ ...h, mode: 'indexeddb' }));
        db.onversionchange = () => db.close(); // another tab upgrades the database: let it
        for (const c of COLLECTIONS) {
          const rows = await req<{ key: string; value: unknown }[]>(
            db.transaction(c, 'readonly').objectStore(c).getAll(),
          );
          for (const r of rows) this.mem.get(c)!.set(r.key, r.value);
        }
        this.revision.update((n) => n + 1);
        if (this.get('meta', ASKED)) this.askToKeep();
      },
      () => {
        this.loadLocal(); // no database after all: work from localStorage
      },
    );
    return this.ready;
  }

  all<T>(c: Collection): T[] {
    return [...this.mem.get(c)!.values()] as T[];
  }

  get<T>(c: Collection, key: string): T | null {
    return (this.mem.get(c)!.get(key) as T | undefined) ?? null;
  }

  /** afterPersist runs only after a successful durable write, never for memory-only recovery. */
  put(c: Collection, key: string, value: unknown, afterPersist?: () => void): void {
    this.mem.get(c)!.set(key, value);
    this.revision.update((n) => n + 1);
    const saved = (): void => {
      if (c === 'sites') this.askToKeep();
      afterPersist?.();
    };
    if (this.db)
      void this.write(c, (s) => s.put({ key, value })).then((ok) => {
        if (ok) saved();
      });
    else if (this.lsWrite(`${LS}${c}/${key}`, value)) saved();
  }

  /** After the first saved bando, ask the browser once not to delete the library; later starts only read its answer. */
  private askToKeep(): void {
    if (this.asked) return;
    this.asked = true;
    const before = this.get<boolean>('meta', ASKED) === true;
    void requestPersistence(typeof navigator === 'undefined' ? undefined : navigator.storage, before).then((p) => {
      this.persistence.set(p);
      if (!before) this.put('meta', ASKED, true);
    });
  }

  delete(c: Collection, key: string): void {
    this.mem.get(c)!.delete(key);
    this.revision.update((n) => n + 1);
    if (this.db) void this.write(c, (s) => s.delete(key));
    else
      try {
        localStorage.removeItem(`${LS}${c}/${key}`);
      } catch {
        /* ignore */
      }
  }

  private open(): Promise<IDBDatabase> {
    return new Promise((ok, ko) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => {
        for (const c of COLLECTIONS)
          if (!r.result.objectStoreNames.contains(c)) r.result.createObjectStore(c, { keyPath: 'key' });
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ko(r.error);
      r.onblocked = () => ko(new Error('blocked'));
    });
  }

  /** One write; a failure (an error, an aborted transaction, a database that is gone) is counted and reported. */
  private write(c: Collection, fn: (s: IDBObjectStore) => void): Promise<boolean> {
    return new Promise((ok) => {
      let settled = false;
      const fail = (error: unknown): void => {
        if (settled) return;
        settled = true;
        this.failed(error);
        ok(false);
      };
      try {
        const tx = this.db!.transaction(c, 'readwrite');
        fn(tx.objectStore(c));
        tx.oncomplete = () => {
          if (!settled) {
            settled = true;
            ok(true);
          }
        };
        // Error followed by abort is one failed write, not two. Keep recovery sources until commit.
        tx.onerror = (e) => {
          e.preventDefault();
          fail(tx.error);
        };
        tx.onabort = () => fail(tx.error ?? { name: 'AbortError' });
      } catch (e) {
        fail(e);
      }
    });
  }

  private failed(e: unknown): void {
    this.health.update((h) => ({ ...h, failed: h.failed + 1, problem: storageProblem(e) }));
  }

  private loadLocal(): void {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k?.startsWith(LS)) continue;
        const [c, ...rest] = k.slice(LS.length).split('/');
        if (!COLLECTIONS.includes(c as Collection)) continue;
        try {
          this.mem.get(c as Collection)!.set(rest.join('/'), JSON.parse(localStorage.getItem(k) ?? 'null'));
        } catch {
          /* a corrupt entry is skipped, the rest still loads */
        }
      }
      this.health.update((h) => ({ ...h, mode: 'local' }));
    } catch (e) {
      // no storage at all: memory only, and the pilot must know it
      this.health.update((h) => ({
        ...h,
        mode: 'memory',
        problem: storageProblem(e) === 'other' ? 'denied' : storageProblem(e),
      }));
    }
  }

  private lsWrite(k: string, v: unknown): boolean {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch (e) {
      this.failed(e); // full or unavailable: kept in memory for this visit, and reported
      return false;
    }
  }
}

function req<T>(r: IDBRequest): Promise<T> {
  return new Promise((ok, ko) => {
    r.onsuccess = () => ok(r.result as T);
    r.onerror = () => ko(r.error);
  });
}
