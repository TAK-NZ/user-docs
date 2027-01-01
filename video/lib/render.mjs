// Draws the video frame by frame in a browser and pipes the frames to ffmpeg.
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { playwright, VIEWPORT, DESKTOP } from './session.mjs';

export const FPS = 30;
// page: video size. screen: the area the screenshots fill. mark: size of the tap ring.
const FORMATS = {
    phone: { page: { width: 1080, height: 1920 }, screen: { width: 760, height: 1345 }, css: VIEWPORT.width, maxZoom: 1.06, mark: 1 },
    // No zoom on desktop: CloudTAK's buttons sit right at the window edges.
    desktop: { page: { width: 1920, height: 1080 }, screen: { width: 1600, height: 900 }, css: DESKTOP.viewport.width, maxZoom: 1, mark: 0.7 }
};

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const round = (v, n = 3) => Math.round(v * 10 ** n) / 10 ** n;

// View transform that zooms by s and brings the target towards the middle of the phone.
// The zoom stays small and centred sideways, so text at the screen edges is not cut off.
function camera(format, box, s, p) {
    const { width: W, height: H } = format.screen;
    const K = W / format.css;
    const scale = 1 + (Math.min(s, format.maxZoom) - 1) * p;
    const cx = (box.x + box.width / 2) * K;
    const cy = (box.y + box.height / 2) * K;
    const x = W * (1 - scale) / 2;
    const y = clamp(H * 0.48 - cy * scale, H * (1 - scale), 0);
    return { scale: round(scale), x: round(x, 1), y: round(y * p, 1), cx, cy };
}
function frameState(format, t, scenes, meta) {
    let i = scenes.findIndex((s) => t < s.end);
    if (i < 0) i = scenes.length - 1;
    const scene = scenes[i];
    const local = t - scene.start;
    const dur = scene.end - scene.start;
    // A screen without narration keeps the sentence before it.
    const spoken = scene.lines.length ? scene.lines : scenes.slice(0, i).flatMap((s) => s.lines);
    const caption = spoken.findLast((l) => t >= l.start)?.text ?? '';
    if (scene.intro) return { mode: 'intro', caption: '' };
    if (scene.outro) return { mode: 'outro', caption: '' };

    const view = (sc, at) => {
        let name = sc.shot;
        if (sc.typing) {
            const p = clamp((at - 0.9) / (sc.end - sc.start - 2.4));
            name = sc.typing + String(Math.max(1, Math.ceil(p * sc.count))).padStart(2, '0');
        }
        const box = meta[name][sc.focus];
        const cam = camera(format, box, sc.zoom ?? 1, ease((at - 0.5) / 0.9));
        return { name, ...cam };
    };
    const front = view(scene, local);
    const state = { mode: 'screen', caption, front: { name: front.name, scale: front.scale, x: front.x, y: front.y }, fade: round(ease(local / 0.3), 2) };
    const prev = scenes[i - 1];
    if (state.fade < 1 && prev && !prev.intro) {
        const b = view(prev, prev.end - prev.start);
        state.back = { name: b.name, scale: b.scale, x: b.x, y: b.y };
    }
    // tap: a press at the end of the screen. ring: only points something out, as soon as the screen is up.
    if (scene.tap || scene.ring) {
        const since = scene.tap ? local - (dur - 1.1) : local - 0.8;
        if (since >= 0) {
            state.tap = {
                x: round(front.x + front.cx * front.scale, 1),
                y: round(front.y + front.cy * front.scale, 1),
                ring: Math.round((170 - 80 * ease(since / 0.45)) * format.mark),
                alpha: round(ease(since / 0.25), 2),
                // The filled dot is the "press".
                dot: scene.tap && since > 0.65 ? Math.round(80 * ease((since - 0.65) / 0.2) * format.mark) : 0
            };
        }
    }
    return state;
}

export async function render({ scenes, meta, shotsDir, assets, title, subtitle, total, audio, output, desktop = false }) {
    const format = FORMATS[desktop ? 'desktop' : 'phone'];
    const browser = await playwright().chromium.launch();
    const page = await browser.newPage({ viewport: format.page });
    const url = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;
    await page.goto(new URL('./stage.html', import.meta.url).href, { waitUntil: 'load' });
    const shots = Object.fromEntries(Object.keys(meta).map((n) => [n, url(`${shotsDir}/${n}.png`)]));
    await page.evaluate(async ({ shots, logo, photo, title, subtitle, desktop }) => {
        window.shots = shots;
        document.body.classList.toggle('desktop', desktop);
        for (const el of document.querySelectorAll('#strip div')) el.style.backgroundImage = `url(${photo})`;
        for (const id of ['logo1', 'logo2', 'logo3']) document.getElementById(id).src = logo;
        document.getElementById('photo').src = photo;
        for (const [id, text] of [['title', title], ['subtitle', subtitle], ['cardTitle', title], ['cardSub', subtitle]]) document.getElementById(id).textContent = text;
        await document.fonts.ready;
    }, { shots, logo: url(`${assets}/logo.png`), photo: url(`${assets}/intro.png`), title, subtitle, desktop });

    const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', audio,
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000',
        '-shortest', '-movflags', '+faststart', output], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise((res, rej) => ffmpeg.on('close', (c) => (c ? rej(new Error(`ffmpeg exit ${c}`)) : res())));

    let lastKey;
    let frame;
    for (let n = 0; n < Math.ceil(total * FPS); n++) {
        const state = frameState(format, n / FPS, scenes, meta);
        const key = JSON.stringify(state);
        if (key !== lastKey) {
            lastKey = key;
            await page.evaluate(async (s) => {
                const $ = (id) => document.getElementById(id);
                $('intro').style.display = s.mode === 'intro' ? 'block' : 'none';
                $('outro').style.display = s.mode === 'outro' ? 'block' : 'none';
                $('caption').textContent = s.caption;
                if (s.mode !== 'screen') return;
                for (const [id, v, o] of [['front', s.front, s.back ? s.fade : 1], ['back', s.back, 1]]) {
                    const img = $(id);
                    img.style.display = v ? 'block' : 'none';
                    if (!v) continue;
                    if (img.dataset.name !== v.name) { img.src = window.shots[v.name]; img.dataset.name = v.name; await img.decode(); }
                    img.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.scale})`;
                    img.style.opacity = o;
                }
                for (const id of ['ring', 'dot']) $(id).style.display = s.tap ? 'block' : 'none';
                if (s.tap) {
                    Object.assign($('ring').style, { left: s.tap.x + 'px', top: s.tap.y + 'px', width: s.tap.ring + 'px', height: s.tap.ring + 'px', opacity: s.tap.alpha });
                    Object.assign($('dot').style, { left: s.tap.x + 'px', top: s.tap.y + 'px', width: s.tap.dot + 'px', height: s.tap.dot + 'px' });
                }
            }, state);
            frame = await page.screenshot({ type: 'jpeg', quality: 95 });
        }
        if (!ffmpeg.stdin.write(frame)) await new Promise((r) => ffmpeg.stdin.once('drain', r));
    }
    ffmpeg.stdin.end();
    await closed;
    await browser.close();
}
