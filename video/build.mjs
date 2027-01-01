// Usage: node video/build.mjs <video-folder> [--desktop]   (needs the screens from capture.mjs)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { synthesize } from './lib/narrate.mjs';
import { render } from './lib/render.mjs';

const name = process.argv[2];
// The landscape version has its own narration and screens.
const desktop = process.argv.includes('--desktop');
const id = desktop ? `${name}-desktop` : name;
const here = new URL('.', import.meta.url).pathname;
const { title, subtitle, scenes, speak, description } = await import(`./${name}/${desktop ? 'script-desktop' : 'script'}.mjs`);
const out = `${here}out/${id}`;
const audioDir = `${out}/audio`;
fs.mkdirSync(audioDir, { recursive: true });

// Narration sets the timing: each screen stays up until its sentences are finished.
let t = 0;
const lines = [];
for (const scene of scenes) {
    scene.start = t;
    t += scene.intro ? 0.4 : 0.45;
    scene.lines = scene.say.map((text) => {
        const line = { text, start: t, ...synthesize(text, speak, audioDir) };
        t += line.seconds + 0.25;
        lines.push(line);
        return line;
    });
    t += scene.tap ? 0.9 : scene.outro ? 1.8 : 0.5;
    scene.end = t;
}
console.log(`length: ${t.toFixed(1)} s`);

const audio = `${audioDir}/narration.wav`;
const inputs = lines.flatMap((l) => ['-i', l.file]);
const delays = lines.map((l, i) => `[${i}]adelay=${Math.round(l.start * 1000)}:all=1[a${i}]`).join(';');
const mix = `${delays};${lines.map((_, i) => `[a${i}]`).join('')}amix=inputs=${lines.length}:normalize=0,apad=whole_dur=${t},loudnorm=I=-15:TP=-1.5:LRA=11`;
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', mix, '-ar', '48000', audio]);

const stamp = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
fs.writeFileSync(`${out}/${id}.srt`, lines.map((l, i) => `${i + 1}\n${stamp(l.start)} --> ${stamp(l.start + l.seconds)}\n${l.text}\n`).join('\n'));
fs.writeFileSync(`${out}/${id}.txt`, `${title} | TAK.NZ\n\n${description}\n`);

const meta = JSON.parse(fs.readFileSync(`${out}/shots/meta.json`, 'utf8'));
// Render beside the final name, so an upload never picks up a half-written video.
const video = `${out}/${id}.mp4`;
const partial = `${out}/${id}.partial.mp4`;
await render({ scenes, meta, shotsDir: `${out}/shots`, assets: `${here}assets`, title, subtitle, total: t, audio, output: partial, desktop });
fs.renameSync(partial, video);
// out/all/ holds every finished video in one place.
fs.mkdirSync(`${here}out/all`, { recursive: true });
fs.rmSync(`${here}out/all/${id}.mp4`, { force: true });
fs.linkSync(video, `${here}out/all/${id}.mp4`);
console.log(video);
