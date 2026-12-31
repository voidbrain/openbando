// tools/ai-proxy.php against a local stand-in for the AI provider: invented key, invented token, no outside request.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import { createServer as createNetServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const SOURCE = readFileSync(new URL('ai-proxy.php', import.meta.url), 'utf8');
const ORIGIN = 'http://localhost:4200';
const TOKEN = 'an-invented-token-for-the-tests';
const KEY = 'an-invented-provider-key';
const ANSWER = '{"reply":"ok","commands":[]}';

const PHP_SKIP = (() => {
  const run = spawnSync('php', ['-r', 'exit(function_exists("curl_init") ? 0 : 2);'], { encoding: 'utf8' });
  if (run.error) return 'php is not installed';
  if (run.status !== 0) return 'php has no curl';
  return false;
})();
// In CI a missing PHP must not look like a pass.
if (PHP_SKIP && process.env.CI) throw new Error(PHP_SKIP);
const OPT = PHP_SKIP ? { skip: PHP_SKIP } : {};
const POSIX_OPT = PHP_SKIP || process.platform === 'win32' ? { skip: PHP_SKIP || 'POSIX folders only' } : {};

function tempDir(t) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'ai-proxy-')));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/** The provider's stand-in: keeps what it was asked, answers with `reply` (a status and a body). */
async function startProvider(t, reply) {
  const seen = [];
  const server = createHttpServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      seen.push({ auth: req.headers.authorization, body: JSON.parse(body) });
      const [status, text] = reply?.() ?? [200, JSON.stringify({ choices: [{ message: { content: ANSWER } }] })];
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(text);
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
  });
  return { url: `http://127.0.0.1:${server.address().port}/v1/chat/completions`, seen };
}

/** The script as a host installs it: a copy alone in its web folder, with its settings filled in. */
async function startProxy(t, provider, settings = {}, { env = {}, workers = false } = {}) {
  const root = tempDir(t);
  const values = {
    UPSTREAM: provider.url,
    UPSTREAM_KEY: KEY,
    APP_TOKEN: TOKEN,
    FORCE_MODEL: 'the-host-model',
    DATA_DIR: join(tempDir(t), 'data'),
    ...settings,
  };
  let source = SOURCE;
  for (const [name, value] of Object.entries(values)) {
    if (value === undefined) continue; // the script's own default
    source = source.replace(new RegExp(`^\\$${name}\\s*=[^;]*;`, 'm'), () => `$${name} = ${JSON.stringify(value)};`);
  }
  assert.ok(source.includes(provider.url), 'the copy talks to the stand-in');
  assert.ok(!/^\$UPSTREAM\s*=.*openai/m.test(source), 'and never to a real provider');
  writeFileSync(join(root, 'ai-proxy.php'), source);

  const probe = createNetServer();
  await new Promise((r) => probe.listen(0, '127.0.0.1', r));
  const { port } = probe.address();
  await new Promise((r) => probe.close(r));
  const child = spawn('php', ['-d', 'sys_temp_dir=', '-S', `127.0.0.1:${port}`, '-t', root], {
    stdio: ['ignore', 'ignore', 'pipe'],
    env: { ...process.env, ...env, ...(workers ? { PHP_CLI_SERVER_WORKERS: '4' } : {}) },
  });
  let stderr = '';
  child.stderr.on('data', (chunk) => (stderr += chunk));
  const closed = new Promise((r) => child.once('close', r));
  t.after(async () => {
    child.kill('SIGTERM');
    const timer = setTimeout(() => child.kill('SIGKILL'), 2000);
    await closed;
    clearTimeout(timer);
  });
  const url = `http://127.0.0.1:${port}/ai-proxy.php`;
  for (let i = 0; ; i++) {
    if (child.exitCode !== null || i > 100) throw new Error(`php -S did not start: ${stderr}`);
    if (await fetch(url, { method: 'OPTIONS' }).then(() => true, () => false)) break;
    await sleep(100);
  }
  const post = (body = {}, headers = {}) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: ORIGIN, Authorization: `Bearer ${TOKEN}`, ...headers },
      body: JSON.stringify({ model: 'any', messages: [{ role: 'user', content: 'hello' }], ...body }),
    });
  return { url, root, data: values.DATA_DIR, post };
}

/** Waits for the next minute when this one is nearly over, so that a burst is counted in one minute. */
async function awayFromTheMinute() {
  const ms = Date.now() % 60_000;
  if (ms > 50_000) await sleep(60_100 - ms);
}

test('an accepted request reaches the provider with the key, and its answer comes back', OPT, async (t) => {
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider);
  const res = await proxy.post();
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal((await res.json()).choices[0].message.content, ANSWER);
  assert.equal(provider.seen[0].auth, `Bearer ${KEY}`);
});

test('a request that is not allowed never reaches the provider', OPT, async (t) => {
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider);
  assert.equal((await fetch(proxy.url)).status, 405);
  assert.equal((await proxy.post({}, { Origin: 'https://untrusted.invalid' })).status, 403);
  assert.equal((await proxy.post({}, { Authorization: 'Bearer another-invented-token' })).status, 401);
  assert.equal((await proxy.post({ messages: 'none' })).status, 400);
  assert.equal((await proxy.post({ messages: [{ role: 'user', content: [{ type: 'image_url' }] }] })).status, 400);
  assert.equal((await proxy.post({ messages: [{ role: 'user', content: 'x'.repeat(61_000) }] })).status, 413);
  const unset = await startProxy(t, provider, { APP_TOKEN: 'change-me-to-a-long-random-string' });
  assert.equal((await unset.post({}, { Authorization: 'Bearer change-me-to-a-long-random-string' })).status, 503);
  assert.equal(provider.seen.length, 0);
});

test('the answer length stays between 1 and the limit, and a block gets the length the app asks for', OPT, async (t) => {
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider);
  const app = readFileSync(new URL('../src/app/services/ai.service.ts', import.meta.url), 'utf8');
  const block = Number(/BLOCK_SCHEMA,\s*(\d+),/.exec(app)[1]);
  for (const asked of [-1, 0, 300, block, 1_000_000, 'long', null])
    assert.equal((await proxy.post({ max_tokens: asked })).status, 200);
  const sent = provider.seen.map((s) => s.body.max_tokens);
  for (const n of sent) assert.ok(Number.isInteger(n) && n >= 1 && n <= 2000, `sent ${sent}`);
  assert.equal(sent[2], 300);
  assert.equal(sent[3], block);
});

test('requests at the same moment are counted one by one', OPT, async (t) => {
  await awayFromTheMinute();
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider, { PER_MINUTE: 5 }, { workers: true });
  const statuses = (await Promise.all(Array.from({ length: 24 }, () => proxy.post()))).map((r) => r.status);
  assert.equal(statuses.filter((s) => s === 200).length, 5);
  assert.equal(statuses.filter((s) => s === 429).length, 19);
  assert.equal(provider.seen.length, 5);
});

test('a limit for the whole day holds for everybody together', OPT, async (t) => {
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider, { PER_DAY: 3, PER_MINUTE: 100 });
  const statuses = [];
  for (let i = 0; i < 5; i++) statuses.push((await proxy.post()).status);
  assert.deepEqual(statuses, [200, 200, 200, 429, 429]);
  assert.equal(provider.seen.length, 3);
  assert.equal(readdirSync(proxy.data).filter((f) => f.endsWith('.day')).length, 1);
});

test('the host chooses the model whenever a key is used', OPT, async (t) => {
  const provider = await startProvider(t);
  const proxy = await startProxy(t, provider);
  await proxy.post({ model: 'another-model' });
  assert.equal(provider.seen[0].body.model, 'the-host-model');
  const open = await startProxy(t, provider, { FORCE_MODEL: '' });
  assert.equal((await open.post({ model: 'another-model' })).status, 503);
  assert.equal(provider.seen.length, 1);
  const own = await startProxy(t, provider, { FORCE_MODEL: '', UPSTREAM_KEY: '' });
  assert.equal((await own.post({ model: 'home-model' })).status, 200);
  assert.equal(provider.seen[1].body.model, 'home-model');
});

test("the provider's own words about an error stay on the host", OPT, async (t) => {
  let reply;
  const provider = await startProvider(t, () => reply);
  const proxy = await startProxy(t, provider);
  const words = JSON.stringify({ error: { message: `Incorrect key ${KEY}` } });
  // 400 and 422 keep their number: the app then asks again in a simpler form
  for (const [status, expected] of [[400, 400], [422, 422], [429, 429], [401, 502], [500, 502], [200, 502]]) {
    reply = [status, words];
    const res = await proxy.post();
    const text = await res.text();
    assert.equal(res.status, expected, `provider ${status}`);
    assert.ok(!text.includes(KEY) && !text.includes('Incorrect'), text);
  }
  reply = [200, JSON.stringify({ choices: [{ message: { content: ANSWER } }], note: KEY })];
  assert.ok(!(await (await proxy.post()).text()).includes(KEY));
});

test('an answer without end is cut off', OPT, async (t) => {
  const provider = await startProvider(t, () => [
    200,
    JSON.stringify({ choices: [{ message: { content: 'x'.repeat(2_000_000) } }] }),
  ]);
  const proxy = await startProxy(t, provider);
  assert.equal((await proxy.post()).status, 502);
});

test('the counters lie outside the web folder, private, without a readable trace of the address', POSIX_OPT, async (t) => {
  const provider = await startProvider(t);
  const temp = tempDir(t);
  const proxy = await startProxy(t, provider, { DATA_DIR: undefined }, { env: { TMPDIR: temp } });
  assert.equal((await proxy.post()).status, 200);
  assert.deepEqual(readdirSync(proxy.root), ['ai-proxy.php']);
  const [folder] = readdirSync(temp).filter((f) => f.startsWith('openbando-ai-'));
  assert.equal(statSync(join(temp, folder)).mode & 0o077, 0);
  assert.match(readFileSync(join(temp, folder, '.htaccess'), 'utf8'), /Require all denied/);
  const hash = createHash('sha1').update('127.0.0.1').digest('hex');
  assert.ok(!readdirSync(join(temp, folder)).some((f) => f.includes(hash) || f.includes('127.0.0.1')));
});

test('without a private folder or a working counter nothing is spent', POSIX_OPT, async (t) => {
  const provider = await startProvider(t);
  const elsewhere = tempDir(t);
  const link = join(tempDir(t), 'link');
  symlinkSync(elsewhere, link);
  const linked = await startProxy(t, provider, { DATA_DIR: link });
  assert.equal((await linked.post()).status, 503);
  // a folder of another user; as root every folder is one's own
  if (process.getuid() !== 0) {
    const foreign = await startProxy(t, provider, { DATA_DIR: '/usr' });
    assert.equal((await foreign.post()).status, 503);
  }
  const data = join(tempDir(t), 'data');
  mkdirSync(join(data, `${new Date().toISOString().slice(0, 10)}.day`), { recursive: true }); // a counter that cannot be opened
  const broken = await startProxy(t, provider, { DATA_DIR: data });
  assert.equal((await broken.post()).status, 429);
  assert.equal(provider.seen.length, 0);
});
