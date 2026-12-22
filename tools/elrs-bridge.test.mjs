import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { request } from 'node:http';
import { createServer } from 'node:net';
import { dirname } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const BRIDGE = fileURLToPath(new URL('elrs_bridge.py', import.meta.url));

async function freePort() {
  const s = createServer();
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  const { port } = s.address();
  await new Promise((r) => s.close(r));
  return port;
}

/** Asks for a WebSocket as a page of `origin` would; the first telemetry text comes with a 101 only. */
function connect(port, origin) {
  return new Promise((resolve, reject) => {
    const req = request({
      host: '127.0.0.1',
      port,
      headers: {
        Connection: 'Upgrade',
        Upgrade: 'websocket',
        'Sec-WebSocket-Version': '13',
        'Sec-WebSocket-Key': Buffer.alloc(16).toString('base64'),
        ...(origin === undefined ? {} : { Origin: origin }),
      },
    });
    req.setTimeout(10_000, () => req.destroy(new Error('no answer from the bridge')));
    req.on('error', reject);
    req.on('response', async (res) => {
      let text = '';
      for await (const chunk of res) text += chunk;
      resolve({ status: res.statusCode, text });
    });
    req.on('upgrade', (res, socket, head) => {
      let text = head.toString('latin1');
      const check = () => {
        if (!text.includes('"lat"')) return;
        socket.destroy();
        resolve({ status: res.statusCode, text });
      };
      socket.on('data', (chunk) => {
        text += chunk.toString('latin1');
        check();
      });
      check();
    });
    req.end();
  });
}

/** Runs the bridge on its simulated flight (invented data) until the test ends. */
async function bridge(t, ...options) {
  return (await printingBridge(t, ...options)).port;
}

/** The same bridge, with what it prints. */
async function printingBridge(t, ...options) {
  const port = await freePort();
  const child = spawn('python3', [BRIDGE, '--simulate', '--ws-port', String(port), ...options], {
    stdio: ['ignore', 'pipe', 'ignore'],
    env: { ...process.env, PYTHONUNBUFFERED: '1' },
  });
  let printed = '';
  child.stdout.on('data', (chunk) => (printed += chunk));
  const closed = new Promise((r) => child.once('close', r));
  t.after(async () => {
    child.kill();
    await closed;
  });
  for (let i = 0; i < 100; i++) {
    if (child.exitCode !== null) throw new Error(`the bridge stopped with code ${child.exitCode}`);
    const up = await fetch(`http://127.0.0.1:${port}`).then(
      (r) => r.ok,
      () => false,
    );
    if (up) return { port, printed: () => printed };
    await sleep(100);
  }
  throw new Error('the bridge did not start');
}

test('OpenBando itself, published or on this computer, gets the telemetry', async (t) => {
  const port = await bridge(t);
  for (const origin of ['https://voidbrain.github.io', 'http://localhost:4200', 'http://127.0.0.1:8000']) {
    const answer = await connect(port, origin);
    assert.equal(answer.status, 101, origin);
    assert.match(answer.text, /"lat"/, origin);
  }
});

test('a page of any other origin, or a client that names none, is refused and gets no position', async (t) => {
  const port = await bridge(t);
  for (const origin of [
    'https://untrusted.invalid',
    'null',
    '',
    undefined,
    'http://localhost.untrusted.invalid',
    'http://localhost:4200.untrusted.invalid',
    'https://voidbrain.github.io.untrusted.invalid',
    'http://voidbrain.github.io',
  ]) {
    const answer = await connect(port, origin);
    assert.equal(answer.status, 403, String(origin));
    assert.doesNotMatch(answer.text, /"lat"|"lon"/, String(origin));
  }
});

test('an origin named with --origin is accepted, and only that one', async (t) => {
  const port = await bridge(t, '--origin', 'http://192.0.2.10:4200');
  assert.equal((await connect(port, 'http://192.0.2.10:4200')).status, 101);
  assert.equal((await connect(port, 'http://192.0.2.10:4300')).status, 403);
});

test('a refused page on the local network gets the exact command that accepts it', async (t) => {
  const { port, printed } = await printingBridge(t, '--origin', 'http://192.0.2.10:4300');
  assert.equal((await connect(port, 'http://192.0.2.10:4200')).status, 403);
  await sleep(200);
  const command = printed()
    .split('\n')
    .find((line) => line.includes('elrs_bridge.py'));
  assert.ok(
    command?.endsWith(
      `elrs_bridge.py --simulate --ws-port ${port} --origin http://192.0.2.10:4300 --origin http://192.0.2.10:4200`,
    ),
    printed(),
  );
});

test('no command is offered for an outside site or for text that is not an address', async (t) => {
  const { port, printed } = await printingBridge(t);
  for (const origin of [
    'https://untrusted.invalid',
    'http://198.41.0.4',
    'http://192.0.2.10:4200;id',
    'http://192.0.2.10:4200/$(id)',
    'http://192.0.2.10.untrusted.invalid:4200',
    'http://999.0.2.10:4200',
  ]) {
    assert.equal((await connect(port, origin)).status, 403, origin);
  }
  await sleep(200);
  assert.match(printed(), /refused a page/);
  assert.doesNotMatch(printed(), /elrs_bridge\.py/);
});

/** Runs Python with the bridge loaded as `b`, and returns the JSON it prints last. */
function python(code) {
  const run = spawnSync('python3', ['-B', '-c', `import sys; sys.path.insert(0, sys.argv[1])\nimport json, elrs_bridge as b\n${code}`, dirname(BRIDGE)], {
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout.trim().split('\n').at(-1));
}

test('the simulated flight keeps sending through full turns, for three hours', () => {
  const { seconds, turned, worst } = python(`
class Clock:
    now = 0.0
    def time(self): return self.now
    def sleep(self, s):
        self.now += s
        s = parser.state
        if 'heading' in s and parser.gps:
            turned.add(int(s['heading'] // 90)); worst[0] = max(worst[0], abs((s['yaw'] - s['heading'] + 180) % 360 - 180))
            parser.gps = False
        if self.now > 3 * 3600: raise SystemExit
class Parser(b.Crsf):
    gps = False
    def decode(self, t, p):
        super().decode(t, p); self.gps = self.gps or t == 0x02
turned, worst, parser, b.time = set(), [0], Parser(), Clock()
try: b.simulate(parser)
except SystemExit: pass
print(json.dumps(dict(seconds=b.time.now, turned=sorted(turned), worst=worst[0])))`);
  assert.ok(seconds > 3 * 3600);
  assert.deepEqual(turned, [0, 1, 2, 3]);
  assert.ok(worst < 0.1, `yaw and heading differ by ${worst} degrees`);
});

test('a real heading above 188 degrees reads right', () => {
  // as a flight controller sends it: course 0 to 360 in the GPS frame, yaw -180 to 180 in the attitude frame
  const state = python(`
import struct
p = b.Crsf()
p.feed(b.frame(0x02, struct.pack('>iiHHHB', 0, 0, 100, 27000, 1010, 9)) + b.frame(0x1E, struct.pack('>hhh', 0, 0, -15708)))
print(json.dumps(p.state))`);
  assert.equal(state.heading, 270);
  assert.ok(Math.abs(state.yaw + 90) < 0.01, String(state.yaw));
});

test('an --origin that no page can match says what to write', async (t) => {
  const { port, printed } = await printingBridge(t, '--origin', 'http://192.0.2.10:4200/');
  assert.equal((await connect(port, 'http://192.0.2.10:4200')).status, 403);
  await sleep(200);
  assert.match(printed(), /--origin http:\/\/192\.0\.2\.10:4200\/ .*never match.* write --origin http:\/\/192\.0\.2\.10:4200$/m);
});
