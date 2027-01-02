// The video: narration, the AI pictures and the screens from capture.mjs (out/promo-sar/screens).
// Usage: node video/promo/search-and-rescue/build.mjs [short]     ("short" makes the 60-second cut)
// Timing and text come from script.md, so edit that and run this again.
// Writes the .mp4, its captions (.srt, .vtt) and a poster picture to out/promo-sar.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { synthesize } from '../../lib/narrate.mjs';
import { playwright } from '../../lib/session.mjs';

const here = new URL('.', import.meta.url).pathname;
const video = new URL('../..', import.meta.url).pathname;
const src = `${here}sources`;
const out = `${video}out/promo-sar`;
const short = process.argv[2] === 'short';
const name = short ? 'search-and-rescue-60s' : 'search-and-rescue';
const work = `${out}/work${short ? '-60s' : ''}`;
const audioDir = `${out}/audio`;
fs.mkdirSync(work, { recursive: true });
fs.mkdirSync(audioDir, { recursive: true });

const W = 1920;
const H = 1080;
const FPS = 30;
const SPEAK = { 'TAK.NZ': 'tack N Z' };

const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);

// Shot list and on-screen messages from script.md.
const script = fs.readFileSync(`${here}script.md`, 'utf8');
const rows = (heading) => script.split(`## ${heading}`)[1].split('\n## ')[0].split('\n')
    .filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const seconds = (t) => t.split(':').reduce((m, s) => m * 60 + Number(s), 0);
let shots = rows('Shot list').map(([n, time, source, picture, narration]) => {
    const [from, to] = time.split('-').map(seconds);
    return { n: Number(n), planned: to - from, source, picture, narration };
});

// What each shot shows. Several parts share the shot's time in proportion to their weight, and so do
// the screens within a part.
const still = (name, weight = 1) => ({ kind: 'still', name, weight });
// A screen is a name from out/promo-sar/screens, optionally with its own weight: ['04-3', 2].
const cloudtak = (screens, weight = 1) => ({ kind: 'cloudtak', screens, weight });
// Screens of Karen's phone, shown in a phone frame on a blurred scene.
const app = (background, screens, weight = 1) => ({ kind: 'app', background, screens, weight });
const frames = (shot, count) => Array.from({ length: count }, (_, i) => `${shot}-${String(i + 1).padStart(2, '0')}`);
const VISUALS = {
    0: [{ kind: 'title', weight: 1 }],
    1: [still('shot-01')],
    3: [still('shot-03')],
    4: [cloudtak(['04-1', ['04-2', 1.5], ['04-3', 1.5]])],
    5: [cloudtak(['05-1', '05-2', '05-3'])],
    6: [cloudtak(['06-1', '06-2'])],
    7: [cloudtak(['07-1', '07-2', ['07-3', 2]])],
    8: [cloudtak(frames('08', 19))],
    9: [app('shot-09', ['09-1', '09-2', '09-3', ['09-4', 1.5], '09-5'])],
    10: [still('shot-10'), app('shot-10', ['10-1', '10-3', ['10-4', 1.5]], 1.8)],
    11: [still('shot-11', 1), cloudtak(frames('11', 50), 2.5)],
    12: [{ kind: 'video', name: 'video-12', cuts: [[0, 10]], weight: 1 }],
    13: [app('shot-12', ['13-1', '13-4', '13-2', ['13-3', 1.5]])],
    14: [still('shot-14')],
    15: [cloudtak(['15-1', ['15-2', 2], '15-3', '15-4', '15-5', '15-6', '15-7', ['15-8', 2]], 1.6), app('shot-14', ['15-app-1', ['15-app-2', 2]])],
    16: [still('shot-16')],
    17: [app('shot-16', [['17-1', 1.5], '17-2', '17-3', '17-4', ['17-5', 1.5]])],
    18: [cloudtak(frames('18', 32))],
    // The helicopter grows a second tail between 3.9 s and 5 s.
    19: [{ kind: 'video', name: 'video-19', cuts: [[0, 3.8], [5, 10]], weight: 1 }],
    20: [{ kind: 'end', weight: 1 }]
};
// The 60-second cut: [shot, seconds, sentences of the "60-second cut" narration, fewer screens].
const SHORT = [
    [0, 3, []],
    [1, 6, [0]],
    [4, 6, [1]],
    [7, 9, [2], [cloudtak(['07-2', ['07-3', 2]])]],
    [11, 10, [3]],
    [15, 8, [4], [cloudtak(['15-2', '15-8'], 1.6), app('shot-14', ['15-app-2'])]],
    [16, 5, [5]],
    [18, 7, []],
    [20, 6, [6, 7, 8]]
];
const sentencesOf = (text) => text.match(/[^.!?]+(?:\.(?=\S)[^.!?]+)*[.!?]+/g)?.map((s) => s.trim()) ?? [];
if (short) {
    const lines = sentencesOf(script.split('## 60-second cut')[1].split('\n## ')[0].split('\n')
        .filter((l) => l.startsWith('>')).map((l) => l.slice(1)).join(' '));
    const used = SHORT.flatMap(([, , picked]) => picked);
    if (used.length !== lines.length) throw new Error(`The 60-second cut has ${lines.length} sentences, SHORT places ${used.length}`);
    shots = SHORT.map(([n, planned, picked, visuals]) => {
        if (visuals) VISUALS[n] = visuals;
        return { n, planned, narration: picked.map((i) => lines[i]).join(' ') };
    });
}

// Narration: a shot runs its planned time, or longer if the voice needs it.
let total = 0;
for (const shot of shots) {
    let t = 0.4;
    shot.lines = sentencesOf(shot.narration).map((s) => {
        const line = { at: t, text: s, ...synthesize(s, SPEAK, audioDir) };
        t += line.seconds + 0.25;
        return line;
    });
    shot.voiced = shot.lines.length ? t : 0;
    // Whole frames, so picture and sound cannot drift apart.
    shot.duration = Math.round(Math.max(shot.planned, shot.voiced + 0.2) * FPS) / FPS;
    shot.start = total;
    total += shot.duration;
}

const url = (file) => `data:image/${file.endsWith('.png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(file).toString('base64')}`;
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const STYLE = `<meta charset="utf-8"><style>
 * { margin:0; padding:0; box-sizing:border-box }
 body { width:${W}px; height:${H}px; overflow:hidden; font-family:'Liberation Sans',Arial,sans-serif; color:#fff; background:#101418 }
 .bg { position:absolute; inset:-40px; background-size:cover; background-position:center; filter:blur(22px) brightness(.55) }
 .bg.intro { filter:blur(16px) brightness(.32) }
 .centre { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:0 160px }
 h1 { font-size:76px; line-height:1.15 }
 p { font-size:38px; line-height:1.4; color:#c9d1d9; margin-top:28px }
 .phone { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); padding:14px; border-radius:62px; background:#05070a; box-shadow:0 30px 90px rgba(0,0,0,.6) }
 .phone img { display:block; height:1016px; border-radius:48px }
</style>`;

function card(part, screen) {
    if (part.kind === 'title') {
        return `<div class="bg intro" style="background-image:url(${url(`${src}/shot-01.jpeg`)})"></div><div class="centre"><img src="${url(`${video}assets/logo.png`)}" style="height:360px"><h1 style="margin-top:56px">When <i>Where</i> Matters.</h1><p style="font-size:40px; margin-top:22px; color:#d5dbe1">Search and rescue. One shared map.</p></div>`;
    }
    if (part.kind === 'end') {
        return `<div class="centre"><img src="${url(`${video}assets/logo.png`)}" style="height:300px"><h1 style="margin-top:50px">tak.nz</h1><p>Simulated scenario. People and events are fictional.</p><p style="font-size:24px">Maps, imagery and elevation: LINZ, CC BY 4.0, and Copernicus GLO-30. Land cover: Landcare Research, CC BY 4.0.<br>Trails and roads: © OpenStreetMap contributors. Weather © Rainbow.ai.</p></div>`;
    }
    return `<div class="bg" style="background-image:url(${url(`${src}/${part.background}.jpeg`)})"></div><div class="phone"><img src="${url(screen)}"></div>`;
}
// The coordinator works with the Data Sync active. Shot 11 was captured that way, so its widget (top
// left) is laid over the other desktop screens taken since the Data Sync was created.
const ACTIVE = { from: 6, screen: `${out}/screens/shot-11-01.png`, x: 12, y: 12, w: 709, h: 90 };
const ENCODE = ['-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(FPS)];

const browser = await playwright().chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const segments = [];
const sounds = [];

for (const shot of shots) {
    const parts = VISUALS[shot.n];
    if (!parts) throw new Error(`No visual for shot ${shot.n}`);
    const weights = parts.reduce((s, p) => s + p.weight, 0);
    let frames = Math.round(shot.duration * FPS);
    let offset = shot.start;
    for (const [i, part] of parts.entries()) {
        const count = i === parts.length - 1 ? frames : Math.round(shot.duration * FPS * part.weight / weights);
        frames -= count;
        const length = count / FPS;
        const file = `${work}/${String(shot.n).padStart(2, '0')}-${i}.mp4`;
        if (part.kind === 'still') {
            // Slow push in. Scaled up first, or zoompan jitters.
            ffmpeg('-i', `${src}/${part.name}.jpeg`, '-vf',
                `scale=${W * 3}:${H * 3}:force_original_aspect_ratio=increase,crop=${W * 3}:${H * 3},zoompan=z='1+0.07*on/${count}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=${count}:s=${W}x${H}:fps=${FPS}`,
                '-frames:v', String(count), ...ENCODE, file);
        } else if (part.kind === 'video') {
            // Take from the cuts in turn until the time is filled.
            let left = length;
            const pieces = [];
            for (const [from, to] of part.cuts) {
                const take = Math.min(left, to - from);
                if (take > 0) pieces.push([from, take]);
                left -= take;
            }
            const inputs = pieces.flatMap(([from, take]) => ['-ss', String(from), '-t', String(take), '-i', `${src}/${part.name}.mp4`]);
            const chain = pieces.map((_, k) => `[${k}:v]scale=${W}:${H}:flags=lanczos,fps=${FPS},setsar=1[v${k}]`).join(';');
            const join = `${pieces.map((_, k) => `[v${k}]`).join('')}concat=n=${pieces.length}:v=1:a=0,tpad=stop_mode=clone:stop_duration=${length}[v]`;
            ffmpeg(...inputs, '-filter_complex', `${chain};${join}`, '-map', '[v]', '-frames:v', String(count), ...ENCODE, file);
            let at = offset;
            for (const [from, take] of pieces) {
                sounds.push({ file: `${src}/${part.name}.mp4`, from, take, at, volume: 0.25 });
                at += take;
            }
        } else {
            const stem = `${work}/${String(shot.n).padStart(2, '0')}-${i}`;
            const list = (part.screens ?? [null]).map((s) => (Array.isArray(s) ? s : [s, 1]));
            const all = list.reduce((sum, [, w]) => sum + w, 0);
            const pieces = [];
            let done = 0;
            let passed = 0;
            for (const [k, [id, weight]] of list.entries()) {
                // Rounded running totals, so the pieces add up to exactly `count` frames.
                passed += weight;
                const n = Math.round(count * passed / all) - done;
                done += n;
                const screen = id && `${out}/screens/shot-${id}.png`;
                let png = screen;
                if (part.kind !== 'cloudtak') {
                    await page.setContent(`<!doctype html>${STYLE}${card(part, screen)}`, { waitUntil: 'load' });
                    png = `${stem}-${k}.png`;
                    await page.screenshot({ path: png });
                }
                const piece = `${stem}-${k}.mp4`;
                const fit = `scale=${W}:${H}:flags=lanczos,setsar=1`;
                const loop = ['-loop', '1', '-framerate', String(FPS), '-i'];
                const picture = part.kind === 'cloudtak' && shot.n >= ACTIVE.from
                    ? [...loop, png, ...loop, ACTIVE.screen, '-filter_complex',
                        `[1:v]crop=${ACTIVE.w}:${ACTIVE.h}:${ACTIVE.x}:${ACTIVE.y}[w];[0:v][w]overlay=${ACTIVE.x}:${ACTIVE.y},${fit}`]
                    : [...loop, png, '-vf', fit];
                if (part.kind === 'title') {
                    const FADE = 0.6;
                    const cover = `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,format=yuv420p`;
                    ffmpeg(...loop, png, ...loop, `${src}/shot-01.jpeg`, '-filter_complex',
                        `[0:v]setsar=1,format=yuv420p[a];[1:v]${cover}[b];[a][b]xfade=transition=fade:duration=${FADE}:offset=${n / FPS - FADE}`,
                        '-frames:v', String(n), ...ENCODE, piece);
                    ffmpeg('-i', png, '-q:v', '3', `${out}/${name}-poster.jpg`);
                } else {
                    ffmpeg(...picture, '-frames:v', String(n), ...ENCODE, piece);
                }
                pieces.push(piece);
            }
            fs.writeFileSync(`${stem}.txt`, pieces.map((p) => `file '${p}'`).join('\n'));
            ffmpeg('-f', 'concat', '-safe', '0', '-i', `${stem}.txt`, '-c', 'copy', file);
        }
        segments.push(file);
        offset += length;
    }
    for (const line of shot.lines) sounds.push({ file: line.file, from: 0, take: line.seconds, at: shot.start + line.at, volume: 1 });
}
await browser.close();

fs.writeFileSync(`${work}/list.txt`, segments.map((s) => `file '${s}'`).join('\n'));
const inputs = sounds.flatMap((s) => ['-ss', String(s.from), '-t', String(s.take), '-i', s.file]);
const chain = sounds.map((s, i) => `[${i}:a]aresample=48000,volume=${s.volume},afade=t=in:d=0.05,adelay=${Math.round(s.at * 1000)}:all=1[a${i}]`).join(';');
const mix = `${chain};${sounds.map((_, i) => `[a${i}]`).join('')}amix=inputs=${sounds.length}:normalize=0,apad=whole_dur=${total},loudnorm=I=-15:TP=-1.5:LRA=11[a]`;
const audio = `${work}/sound.wav`;
ffmpeg(...inputs, '-filter_complex', mix, '-map', '[a]', '-ar', '48000', audio);
const final = `${out}/${name}.mp4`;
ffmpeg('-f', 'concat', '-safe', '0', '-i', `${work}/list.txt`, '-i', audio, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final);

const cues = shots.flatMap((s) => s.lines.map((l) => ({ from: s.start + l.at, to: s.start + l.at + l.seconds, text: l.text })));
const stamp = (t, point) => new Date(Math.round(t * 1000)).toISOString().slice(11, 23).replace('.', point);
fs.writeFileSync(`${out}/${name}.srt`, cues.map((c, i) => `${i + 1}\n${stamp(c.from, ',')} --> ${stamp(c.to, ',')}\n${c.text}\n`).join('\n'));
fs.writeFileSync(`${out}/${name}.vtt`, `WEBVTT\n\n${cues.map((c) => `${stamp(c.from, '.')} --> ${stamp(c.to, '.')}\n${c.text}\n`).join('\n')}`);
console.log('shot  planned  used  voice');
for (const s of shots) console.log(`${String(s.n).padStart(4)}  ${String(s.planned).padStart(7)}  ${s.duration.toFixed(1).padStart(4)}  ${s.voiced.toFixed(1).padStart(5)}`);
const speech = shots.flatMap((s) => s.lines).reduce((sum, l) => sum + l.seconds, 0);
console.log(`total ${total.toFixed(1)} s, speech ${speech.toFixed(1)} s`);
console.log(final);
