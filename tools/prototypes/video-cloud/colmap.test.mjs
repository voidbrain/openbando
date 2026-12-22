// colmap.sh with stand-ins for colmap and ffmpeg: what it does before and between the slow stages.
// Run on a Mac (zsh): node --test tools/prototypes/video-cloud/colmap.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const repo = path.resolve(import.meta.dirname, '../../..');
const log = path.join(repo, 'public/guide-demo/flight.csv');

function setup(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'colmap-test-')));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const bin = path.join(dir, 'bin');
  fs.mkdirSync(bin);
  const tool = (name, body) => fs.writeFileSync(path.join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  // each frame holds the video's own text; the reconstruction is one piece that the log cannot place
  tool('ffmpeg', 'while [ "$1" != -i ]; do shift; done; for n in 1 2 3 4; do cp "$2" "images/f000$n.jpg"; done');
  tool('colmap', 'case $1 in mapper) mkdir -p sparse/0;; model_aligner) exit 1;; esac');
  for (const v of ['a', 'b']) fs.writeFileSync(path.join(dir, `${v}.mp4`), `video ${v}`);
  const work = path.join(dir, 'work');
  const run = (video, fps = '6', offset = '-0.69') => {
    const r = spawnSync(
      path.join(repo, 'tools/prototypes/video-cloud/colmap.sh'),
      [repo, work, path.join(dir, video), log, fps, offset],
      { encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } },
    );
    return { status: r.status, out: r.stdout + r.stderr };
  };
  return { work, run, frame: () => fs.readFileSync(path.join(work, 'images/f0001.jpg'), 'utf8') };
}

test('runs in a new work folder without a build step first', (t) => {
  const { run } = setup(t);
  const { out } = run('a.mp4');
  assert.doesNotMatch(out, /Cannot find module/);
  assert.match(out, /4 of 4 frames have a position/);
});

test('refuses a folder that holds the frames of another video or rate, and keeps them', (t) => {
  const { run, frame } = setup(t);
  run('a.mp4');
  for (const [video, fps] of [
    ['b.mp4', '6'],
    ['a.mp4', '3'],
  ]) {
    const { status, out } = run(video, fps);
    assert.notEqual(status, 0);
    assert.match(out, /another work folder/);
    assert.doesNotMatch(out, /offset/); // before any slow stage
    assert.equal(frame(), 'video a');
  }
  assert.match(run('a.mp4').out, /4 of 4 frames have a position/); // the same video again reuses them
});

test('refuses frames it has no record of: an older run, or one that stopped half way', (t) => {
  const { work, run } = setup(t);
  fs.mkdirSync(path.join(work, 'images'), { recursive: true });
  fs.writeFileSync(path.join(work, 'images/f0001.jpg'), 'unknown');
  const { status, out } = run('a.mp4');
  assert.notEqual(status, 0);
  assert.match(out, /another work folder/);
  assert.equal(fs.readFileSync(path.join(work, 'images/f0001.jpg'), 'utf8'), 'unknown');
});

test("leaves every file of a folder that is not its own, such as the owner's COLMAP project", (t) => {
  const { work, run } = setup(t);
  const own = ['sparse/0/points3D.bin', 'aligned/0.log', 'db.db', 'refs.txt', 'merged-points3D.txt', 'frames.txt', '.hidden'];
  for (const file of own) {
    fs.mkdirSync(path.dirname(path.join(work, file)), { recursive: true });
    fs.writeFileSync(path.join(work, file), `mine: ${file}`);
    const { status, out } = run('a.mp4');
    assert.notEqual(status, 0, file);
    assert.match(out, /another work folder/, file);
    const left = fs.readdirSync(work, { recursive: true }).filter((f) => fs.statSync(path.join(work, f)).isFile());
    assert.deepEqual(left, [file]); // nothing deleted, nothing added
    assert.equal(fs.readFileSync(path.join(work, file), 'utf8'), `mine: ${file}`);
    fs.rmSync(work, { recursive: true });
  }
});

test('runs again in its own folder after a run that stopped once the frames were done', (t) => {
  const { work, run } = setup(t);
  assert.notEqual(run('a.mp4', '6', '').status, 0); // no offset given, and the text video has nothing to sync
  assert.ok(fs.existsSync(path.join(work, 'frames.txt')));
  assert.match(run('a.mp4').out, /4 of 4 frames have a position/);
});
