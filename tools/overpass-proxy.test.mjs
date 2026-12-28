import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import { createServer as createNetServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const TOOLS_DIR = dirname(fileURLToPath(new URL('overpass-proxy.php', import.meta.url)));
const ALLOWED_ORIGIN = 'http://localhost:4200';

const PHP_SKIP = (() => {
  const run = spawnSync('php', ['-r', 'exit(function_exists("curl_init") ? 0 : 2);'], { encoding: 'utf8' });
  if (run.error) return 'php is not installed';
  if (run.status === 2) return 'php curl extension is not available';
  if (run.status !== 0) return `php exited with status ${run.status}`;
  return false;
})();

const SKIP_OPT = PHP_SKIP ? { skip: PHP_SKIP } : {};

const queryFor = (id) => `[out:json][timeout:10];node(${id}.0,1.0,${id}.001,1.001);out;`;
const cacheName = (q) => `${createHash('sha1').update(q).digest('hex')}.json`;

async function freePort() {
  const s = createNetServer();
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  const { port } = s.address();
  await new Promise((r) => s.close(r));
  return port;
}

function tempDir(t, prefix = 'overpass-proxy-') {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/** Starts a local HTTP server standing in for Overpass with invented responses. */
async function startUpstream(t, handler) {
  let hits = 0;
  const server = createHttpServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      hits += 1;
      if (handler) {
        handler(res, { hits, body });
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ elements: [{ type: 'node', id: hits, lat: 1.0, lon: 1.0 }] }));
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
  });
  return { url: `http://127.0.0.1:${port}/api/interpreter`, hits: () => hits };
}

/** Starts php -S serving tools/ with the proxy configured against the local upstream. */
async function startProxy(t, { upstream, dataDir, maxBytes, env = {}, workers = false } = {}) {
  const port = await freePort();
  const childEnv = { ...process.env, ...env };
  if (upstream !== undefined) childEnv.OPENBANDO_OVERPASS_UPSTREAMS = upstream;
  if (dataDir !== undefined) childEnv.OPENBANDO_OVERPASS_DATA_DIR = dataDir;
  else delete childEnv.OPENBANDO_OVERPASS_DATA_DIR;
  if (maxBytes !== undefined) childEnv.OPENBANDO_OVERPASS_MAX_BYTES = String(maxBytes);
  else delete childEnv.OPENBANDO_OVERPASS_MAX_BYTES;
  if (workers && process.platform !== 'win32') childEnv.PHP_CLI_SERVER_WORKERS = '4';

  const args = ['-d', 'sys_temp_dir=', '-S', `127.0.0.1:${port}`, '-t', TOOLS_DIR];
  const child = spawn('php', args, { stdio: ['ignore', 'ignore', 'pipe'], env: childEnv });
  let stderr = '';
  child.stderr.on('data', (chunk) => (stderr += chunk));
  const closed = new Promise((r) => child.once('close', r));
  t.after(async () => {
    child.kill('SIGTERM');
    const timer = setTimeout(() => child.kill('SIGKILL'), 2000);
    timer.unref();
    await closed;
    clearTimeout(timer);
  });

  const base = `http://127.0.0.1:${port}`;
  const url = `${base}/overpass-proxy.php`;
  for (let i = 0; i < 100; i++) {
    if (child.exitCode !== null) throw new Error(`php -S stopped with code ${child.exitCode}: ${stderr}`);
    const ok = await fetch(url, { method: 'OPTIONS' }).then(
      (r) => r.status === 204,
      () => false,
    );
    if (ok) {
      const post = (query, headers = {}) =>
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...headers },
          body: `data=${encodeURIComponent(query)}`,
        });
      return { base, url, post };
    }
    await sleep(100);
  }
  throw new Error(`php -S did not start: ${stderr}`);
}

test('default storage stays outside the web root and writes a deny file', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t);
  const fakeTmp = tempDir(t, 'overpass-tmp-');
  const proxy = await startProxy(t, {
    upstream: upstream.url,
    env: { TMPDIR: fakeTmp, TEMP: fakeTmp, TMP: fakeTmp },
  });

  const q = queryFor(1);
  const first = await proxy.post(q, { Origin: ALLOWED_ORIGIN });
  assert.equal(first.status, 200);
  assert.equal(first.headers.get('x-cache'), 'MISS');
  assert.equal(first.headers.get('access-control-allow-origin'), ALLOWED_ORIGIN);
  assert.equal((await first.json()).elements[0].id, 1);

  assert.equal(existsSync(join(TOOLS_DIR, 'overpass-cache')), false);
  const dirs = readdirSync(fakeTmp).filter((name) => name.startsWith('openbando-overpass-'));
  assert.equal(dirs.length, 1);

  const storageRoot = join(fakeTmp, dirs[0]);
  if (process.platform !== 'win32') {
    assert.equal(statSync(storageRoot).mode & 0o077, 0);
  }
  for (const dir of [storageRoot, join(storageRoot, 'cache'), join(storageRoot, 'rate')]) {
    const deny = readFileSync(join(dir, '.htaccess'), 'utf8');
    assert.match(deny, /Require all denied/);
    assert.match(deny, /Deny from all/);
  }

  const second = await proxy.post(q, { Origin: ALLOWED_ORIGIN });
  assert.equal(second.status, 200);
  assert.equal(second.headers.get('x-cache'), 'HIT');
  assert.equal(upstream.hits(), 1);

  const probe = await fetch(`${proxy.base}/overpass-cache/${cacheName(q)}`);
  assert.equal(probe.status, 404);
});

test('a configured storage folder also gets deny files', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t);
  const dataDir = join(tempDir(t), 'custom-storage');
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir });

  const res = await proxy.post(queryFor(2));
  assert.equal(res.status, 200);
  for (const dir of [dataDir, join(dataDir, 'cache'), join(dataDir, 'rate')]) {
    const deny = readFileSync(join(dir, '.htaccess'), 'utf8');
    assert.match(deny, /Require all denied/);
    assert.match(deny, /Deny from all/);
  }
});

test('expired cache files are deleted from disk and not served stale', SKIP_OPT, async (t) => {
  let failUpstream = false;
  const upstream = await startUpstream(t, (res, { hits }) => {
    if (failUpstream) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'busy' }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ elements: [{ type: 'node', id: hits }] }));
  });
  const dataDir = tempDir(t);
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir });

  const qA = queryFor(10);
  const qB = queryFor(11);
  assert.equal((await proxy.post(qA)).status, 200);
  assert.equal((await proxy.post(qB)).status, 200);

  const cacheDir = join(dataDir, 'cache');
  const fileA = join(cacheDir, cacheName(qA));
  const fileB = join(cacheDir, cacheName(qB));
  assert.equal(existsSync(fileA), true);
  assert.equal(existsSync(fileB), true);

  const eightDaysAgo = new Date(Date.now() - 8 * 24 * 3600 * 1000);
  utimesSync(fileA, eightDaysAgo, eightDaysAgo);

  const hitB = await proxy.post(qB);
  assert.equal(hitB.status, 200);
  assert.equal(hitB.headers.get('x-cache'), 'HIT');
  assert.equal(existsSync(fileA), false);
  assert.equal(existsSync(fileB), true);

  // Even when every upstream fails, an expired file is deleted rather than kept or served stale.
  failUpstream = true;
  utimesSync(fileB, eightDaysAgo, eightDaysAgo);
  const missB = await proxy.post(qB);
  assert.equal(missB.status, 503);
  assert.equal(existsSync(fileB), false);
});

test('past the size limit, the oldest cache files are deleted first', SKIP_OPT, async (t) => {
  let padSize = 160;
  const upstream = await startUpstream(t, (res, { hits }) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ elements: [{ type: 'node', id: hits, pad: 'x'.repeat(padSize) }] }));
  });
  const dataDir = tempDir(t);
  const maxBytes = 450;
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir, maxBytes });
  const cacheDir = join(dataDir, 'cache');

  const q1 = queryFor(21);
  const q2 = queryFor(22);
  const q3 = queryFor(23);
  const f1 = join(cacheDir, cacheName(q1));
  const f2 = join(cacheDir, cacheName(q2));
  const f3 = join(cacheDir, cacheName(q3));

  assert.equal((await proxy.post(q1)).status, 200);
  const t1 = new Date(Date.now() - 30_000);
  utimesSync(f1, t1, t1);

  assert.equal((await proxy.post(q2)).status, 200);
  const t2 = new Date(Date.now() - 20_000);
  utimesSync(f2, t2, t2);

  assert.equal(existsSync(f1), true);
  assert.equal(existsSync(f2), true);

  assert.equal((await proxy.post(q3)).status, 200);
  assert.equal(existsSync(f1), false);
  assert.equal(existsSync(f2), true);
  assert.equal(existsSync(f3), true);

  const totalBytes = () =>
    readdirSync(cacheDir)
      .filter((name) => name.endsWith('.json'))
      .reduce((sum, name) => sum + statSync(join(cacheDir, name)).size, 0);
  assert.ok(totalBytes() <= maxBytes, `cache holds ${totalBytes()} bytes, cap is ${maxBytes}`);

  // A single answer larger than the cap is still served, without breaking the cap.
  padSize = 600;
  const qBig = queryFor(24);
  const big = await proxy.post(qBig);
  assert.equal(big.status, 200);
  assert.equal(big.headers.get('x-cache'), 'MISS');
  assert.equal(existsSync(join(cacheDir, cacheName(qBig))), false);
  assert.ok(totalBytes() <= maxBytes);
});

test('requests are limited per address and expired counters are deleted', SKIP_OPT, async (t) => {
  // Avoid straddling a minute boundary during the 21-request burst.
  const msIntoMinute = Date.now() % 60_000;
  if (msIntoMinute > 56_000) await sleep(60_100 - msIntoMinute);

  const upstream = await startUpstream(t);
  const dataDir = tempDir(t);
  const rateDir = join(dataDir, 'rate');
  mkdirSync(rateDir, { recursive: true });
  const staleCounter = join(rateDir, 'stale-0.cnt');
  writeFileSync(staleCounter, '5');
  const fourMinutesAgo = new Date(Date.now() - 240_000);
  utimesSync(staleCounter, fourMinutesAgo, fourMinutesAgo);

  const proxy = await startProxy(t, { upstream: upstream.url, dataDir });
  const q = queryFor(30);

  for (let i = 0; i < 20; i++) {
    const res = await proxy.post(q);
    assert.equal(res.status, 200, `request ${i + 1}`);
  }
  assert.equal(existsSync(staleCounter), false);

  const limited = await proxy.post(q);
  assert.equal(limited.status, 429);
  assert.equal(await limited.text(), 'slow down');
});

test('concurrent requests do not break cache or counter files', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t, (res, { hits }) => {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ elements: [{ type: 'node', id: hits, pad: 'z'.repeat(4000) }] }));
    }, 40);
  });
  const dataDir = tempDir(t);
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir, workers: true });
  const q = queryFor(40);

  const answers = await Promise.all(Array.from({ length: 6 }, () => proxy.post(q)));
  for (const res of answers) {
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.elements[0].pad.length, 4000);
  }

  const cacheDir = join(dataDir, 'cache');
  const cached = JSON.parse(readFileSync(join(cacheDir, cacheName(q)), 'utf8'));
  assert.equal(cached.elements[0].pad.length, 4000);
  const leftovers = readdirSync(cacheDir).filter((name) => name.includes('.tmp.'));
  assert.deepEqual(leftovers, []);

  const rateDir = join(dataDir, 'rate');
  const counterFiles = readdirSync(rateDir).filter((name) => name.endsWith('.cnt'));
  assert.ok(counterFiles.length >= 1);
  let counted = 0;
  for (const name of counterFiles) {
    const text = readFileSync(join(rateDir, name), 'utf8').trim();
    assert.match(text, /^[1-9]\d*$/);
    counted += Number(text);
  }
  assert.equal(counted, 6);
});

test('method, origin and query checks keep refusing invalid requests', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t);
  const dataDir = tempDir(t);
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir });

  assert.equal((await fetch(proxy.url)).status, 405);
  assert.equal((await proxy.post(queryFor(50), { Origin: 'https://untrusted.invalid' })).status, 403);
  assert.equal((await proxy.post('not-overpass')).status, 400);
  assert.equal(upstream.hits(), 0);
});

test('without a private folder or a working counter nothing is asked', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t);
  const link = join(tempDir(t), 'link');
  symlinkSync(tempDir(t), link);
  const linked = await startProxy(t, { upstream: upstream.url, dataDir: link });
  assert.equal((await linked.post(queryFor(60))).status, 503);
  // a folder of another user; as root every folder is one's own
  if (process.getuid && process.getuid() !== 0) {
    const foreign = await startProxy(t, { upstream: upstream.url, dataDir: '/usr' });
    assert.equal((await foreign.post(queryFor(61))).status, 503);
  }

  // counters that cannot be opened, for this minute and the next
  const dataDir = tempDir(t);
  const address = createHash('sha1').update('127.0.0.1').digest('hex');
  const minute = Math.floor(Date.now() / 60_000);
  for (const m of [minute, minute + 1]) mkdirSync(join(dataDir, 'rate', `${address}-${m}.cnt`), { recursive: true });
  const broken = await startProxy(t, { upstream: upstream.url, dataDir });
  assert.equal((await broken.post(queryFor(62))).status, 429);
  assert.equal(upstream.hits(), 0);
});

test('a folder left open to others is closed before it is used', SKIP_OPT, async (t) => {
  if (process.platform === 'win32') return;
  const upstream = await startUpstream(t);
  const dataDir = join(tempDir(t), 'open');
  mkdirSync(dataDir, { mode: 0o755 });
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir });
  assert.equal((await proxy.post(queryFor(63))).status, 200);
  assert.equal(statSync(dataDir).mode & 0o077, 0);
});

test('an answer over the size limit is stopped and not kept', SKIP_OPT, async (t) => {
  const upstream = await startUpstream(t, (res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ elements: [], pad: 'x'.repeat(300_000) }));
  });
  const dataDir = tempDir(t);
  const env = { OPENBANDO_OVERPASS_MAX_ANSWER: '100000' };
  const proxy = await startProxy(t, { upstream: upstream.url, dataDir, env });
  assert.equal((await proxy.post(queryFor(64))).status, 502);
  assert.deepEqual(
    readdirSync(join(dataDir, 'cache')).filter((name) => name.endsWith('.json')),
    [],
  );
});
