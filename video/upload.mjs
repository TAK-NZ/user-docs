// Uploads the built videos to the TAK.NZ YouTube channel. Setup: see YOUTUBE.md.
//
//   node video/upload.mjs login              sign in once and save the token
//   node video/upload.mjs plan               show what would be uploaded (no network)
//   node video/upload.mjs upload [name ...]  upload as Unlisted, with captions and playlist
//   node video/upload.mjs publish [name ...] make uploaded videos Public
//   node video/upload.mjs order              sort the playlists (upload does this too)
//
// The how-to videos (VIDEOS) and the promo videos (PROMOS) are both listed here.
//
// youtube-videos.json records what has been uploaded, so a re-run carries on where it stopped.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import readline from 'node:readline';

const HERE = new URL('.', import.meta.url).pathname;
const DIR = path.join(os.homedir(), '.youtube');
const CLIENT = path.join(DIR, 'client_secret.json');
const TOKEN = path.join(DIR, 'token.json');
const STATE = path.join(HERE, 'youtube-videos.json');
const CHANNEL = '@tak-nz';
const SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';
const REDIRECT = 'http://127.0.0.1:8765';
const API = 'https://www.googleapis.com/youtube/v3';
const UPLOAD = 'https://www.googleapis.com/upload/youtube/v3';

// Order here is the upload and playlist order.
const VIDEOS = [
    'get-started', 'read-the-map', 'channels', 'place-a-marker', 'draw-lines-and-areas',
    'send-a-message', 'data-sync', 'live-feeds', 'offline-maps', 'lost-phone', 'team-admin'
];
// Promo videos, and the folder under out/ that their build writes to. Title, description and tags
// are in promo/<name>/youtube.mjs.
const PROMOS = { 'search-and-rescue': 'promo-sar' };
const PLAYLISTS = {
    phone: { title: 'TAK.NZ how-to: phone', description: 'Short guides to TAK.NZ on your phone. More at https://docs.tak.nz' },
    desktop: { title: 'TAK.NZ how-to: computer', description: 'Short guides to TAK.NZ in a web browser on your computer. More at https://docs.tak.nz' },
    'use-cases': { title: 'TAK.NZ use cases', description: "How New Zealand's emergency responders can use TAK.NZ. More at https://tak.nz/use-cases/" }
};
const TAGS = ['TAK.NZ', 'TAK', 'CloudTAK', 'Team Awareness Kit', 'New Zealand', 'emergency services', 'how to'];
const CATEGORY = '28'; // Science & Technology

async function planned(names) {
    const list = [];
    for (const format of ['phone', 'desktop']) {
        for (const name of VIDEOS) {
            const script = `${HERE}${name}/${format === 'desktop' ? 'script-desktop' : 'script'}.mjs`;
            if (!fs.existsSync(script)) continue;
            const id = format === 'desktop' ? `${name}-desktop` : name;
            if (names.length && !names.includes(id)) continue;
            const { title, youtubeTitle, description } = await import(script);
            const dir = `${HERE}out/${id}`;
            list.push({
                id, format,
                title: youtubeTitle ?? `${title}${format === 'desktop' ? ' on your computer' : ''} | TAK.NZ how-to`,
                description,
                file: `${dir}/${id}.mp4`,
                captions: `${dir}/${id}.srt`
            });
        }
    }
    for (const [id, folder] of Object.entries(PROMOS)) {
        if (names.length && !names.includes(id)) continue;
        const { title, description, tags } = await import(`${HERE}promo/${id}/youtube.mjs`);
        const dir = `${HERE}out/${folder}`;
        list.push({
            id, format: 'use-cases', title, description, tags,
            file: `${dir}/${id}.mp4`,
            captions: `${dir}/${id}.srt`,
            thumbnail: `${dir}/${id}-poster.jpg`
        });
    }
    return list;
}

const readJson = (file, fallback) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback);
const saveState = (state) => fs.writeFileSync(STATE, `${JSON.stringify(state, null, 2)}\n`);

function client() {
    if (!fs.existsSync(CLIENT)) throw new Error(`Missing ${CLIENT}. Follow video/YOUTUBE.md.`);
    const { installed } = JSON.parse(fs.readFileSync(CLIENT, 'utf8'));
    if (!installed) throw new Error(`${CLIENT} is not a "Desktop app" client. Create one of that type.`);
    return installed;
}

async function tokenRequest(params) {
    const { client_id, client_secret } = client();
    const res = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        body: new URLSearchParams({ client_id, client_secret, ...params })
    });
    const body = await res.json();
    if (!res.ok) throw new Error(`Google sign-in failed: ${body.error_description || body.error}. Run "login" again.`);
    return body;
}

let access;
async function call(url, { method = 'GET', headers = {}, body } = {}) {
    if (!access) {
        const saved = readJson(TOKEN);
        if (!saved) throw new Error('Not signed in. Run: node video/upload.mjs login');
        access = (await tokenRequest({ grant_type: 'refresh_token', refresh_token: saved.refresh_token })).access_token;
    }
    const res = await fetch(url, { method, body, headers: { Authorization: `Bearer ${access}`, ...headers } });
    const text = await res.text();
    if (!res.ok) {
        let reason = text;
        try { const e = JSON.parse(text).error; reason = `${e.errors?.[0]?.reason}: ${e.message}`; } catch { /* not JSON */ }
        throw new Error(`${method} ${new URL(url).pathname} returned ${res.status} ${reason}`);
    }
    return { headers: res.headers, json: text ? JSON.parse(text) : {} };
}

const post = (url, data, method = 'POST') => call(url, { method, body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });

// Stop if the token belongs to another channel, so nothing lands in a personal account.
async function checkChannel() {
    const { json } = await call(`${API}/channels?part=snippet&mine=true`);
    const channel = json.items?.[0];
    const handle = channel?.snippet?.customUrl;
    if (handle?.toLowerCase() !== CHANNEL) {
        throw new Error(`Signed in to "${channel?.snippet?.title ?? 'no channel'}" (${handle ?? 'no handle'}), not ${CHANNEL}. Run "login" again and pick the TAK.NZ channel.`);
    }
    return channel;
}

// Waits for Google to redirect back. If the browser runs on another machine that page cannot
// load, so the address can be pasted here instead.
function waitForCode(state) {
    return new Promise((resolve, reject) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        const finish = (url) => {
            const q = new URL(url, REDIRECT).searchParams;
            if (q.get('state') !== state || !(q.get('code') || q.get('error'))) return false;
            server.close();
            rl.close();
            if (q.get('error')) reject(new Error(`Google returned ${q.get('error')}`));
            else resolve(q.get('code'));
            return true;
        };
        const server = http.createServer((req, res) => {
            const ok = finish(req.url);
            res.end(ok ? 'Signed in. You can close this tab.' : 'Not the expected sign-in response.');
        });
        server.on('error', () => {});
        server.listen(8765, '127.0.0.1');
        rl.on('line', (line) => {
            try { if (!finish(line.trim())) console.log('That address does not match this sign-in.'); } catch { console.log('That is not an address.'); }
        });
    });
}

async function login() {
    const { client_id } = client();
    const verifier = crypto.randomBytes(48).toString('base64url');
    const state = crypto.randomBytes(16).toString('hex');
    const url = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
        client_id, redirect_uri: REDIRECT, response_type: 'code', scope: SCOPE, state,
        access_type: 'offline', prompt: 'consent select_account',
        code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'),
        code_challenge_method: 'S256'
    })}`;
    console.log(`Open this address in your browser:\n\n${url}\n\nIf the page after "Allow" does not load, copy its full address, paste it here and press Enter.`);
    const code = await waitForCode(state);
    const token = await tokenRequest({ grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: REDIRECT });
    if (!token.refresh_token) throw new Error('Google sent no refresh token. Run "login" again.');
    fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(TOKEN, JSON.stringify({ refresh_token: token.refresh_token }), { mode: 0o600 });
    access = token.access_token;
    const channel = await checkChannel();
    console.log(`Signed in to ${channel.snippet.title} (${channel.snippet.customUrl}).`);
}

const statusFor = (privacyStatus) => ({
    privacyStatus,
    selfDeclaredMadeForKids: false,
    // "Altered or synthetic content": the intro photos and promo scenes are AI-generated and the voice is synthetic.
    containsSyntheticMedia: true,
    embeddable: true,
    publicStatsViewable: true,
    license: 'youtube'
});

async function insertVideo(v) {
    const meta = {
        snippet: { title: v.title, description: v.description, tags: v.tags ?? TAGS, categoryId: CATEGORY, defaultLanguage: 'en', defaultAudioLanguage: 'en-NZ' },
        status: statusFor('unlisted'),
        paidProductPlacementDetails: { hasPaidProductPlacement: false }
    };
    const data = fs.readFileSync(v.file);
    const start = await call(`${UPLOAD}/videos?uploadType=resumable&part=snippet,status,paidProductPlacementDetails&notifySubscribers=false`, {
        method: 'POST',
        body: JSON.stringify(meta),
        headers: { 'Content-Type': 'application/json', 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(data.length) }
    });
    const { json } = await call(start.headers.get('location'), { method: 'PUT', body: data, headers: { 'Content-Type': 'video/mp4' } });
    return json.id;
}

async function insertCaptions(videoId, file) {
    const boundary = crypto.randomBytes(16).toString('hex');
    const meta = JSON.stringify({ snippet: { videoId, language: 'en', name: '' } });
    const body = `--${boundary}\r\nContent-Type: application/json\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/octet-stream\r\n\r\n${fs.readFileSync(file, 'utf8')}\r\n--${boundary}--`;
    await call(`${UPLOAD}/captions?uploadType=multipart&part=snippet`, { method: 'POST', body, headers: { 'Content-Type': `multipart/related; boundary=${boundary}` } });
}

// Needs a channel that is allowed custom thumbnails (verified by phone).
async function setThumbnail(videoId, file) {
    await call(`${UPLOAD}/thumbnails/set?videoId=${videoId}&uploadType=media`, { method: 'POST', body: fs.readFileSync(file), headers: { 'Content-Type': 'image/jpeg' } });
}

async function playlistId(format, state) {
    state.playlists[format] ||= (await post(`${API}/playlists?part=snippet,status`, { snippet: PLAYLISTS[format], status: { privacyStatus: 'public' } })).json.id;
    saveState(state);
    return state.playlists[format];
}

// YouTube can answer 409 (or 404) for a while after a playlist is created. Check before each
// attempt, so a video that did get added is not added twice.
async function addToPlaylist(playlist, videoId) {
    for (let attempt = 1; ; attempt++) {
        try {
            const { json } = await call(`${API}/playlistItems?part=id&playlistId=${playlist}&videoId=${videoId}`);
            if (!json.items?.length) await post(`${API}/playlistItems?part=snippet`, { snippet: { playlistId: playlist, resourceId: { kind: 'youtube#video', videoId } } });
            return;
        } catch (err) {
            if (attempt === 5 || !/ returned (404|409) /.test(err.message)) throw err;
            await new Promise((resolve) => setTimeout(resolve, attempt * 5000));
        }
    }
}
async function upload(names) {
    const list = await planned(names);
    const missing = list.filter((v) => [v.file, v.captions, v.thumbnail].some((f) => f && !fs.existsSync(f)));
    if (missing.length) throw new Error(`Not built: ${missing.map((v) => v.id).join(', ')}`);
    await checkChannel();
    const state = readJson(STATE, { playlists: {}, videos: {} });
    for (const v of list) {
        const done = (state.videos[v.id] ||= {});
        if (!done.videoId) {
            done.videoId = await insertVideo(v);
            done.privacy = 'unlisted';
            saveState(state);
        }
        if (!done.captions) {
            await insertCaptions(done.videoId, v.captions);
            done.captions = true;
            saveState(state);
        }
        if (!done.playlist) {
            await addToPlaylist(await playlistId(v.format, state), done.videoId);
            done.playlist = true;
            saveState(state);
        }
        // Last, so that a channel without custom thumbnails still gets everything else.
        if (v.thumbnail && !done.thumbnail) {
            await setThumbnail(done.videoId, v.thumbnail);
            done.thumbnail = true;
            saveState(state);
        }
        console.log(`${v.id}: https://youtu.be/${done.videoId} (${done.privacy})`);
    }
    await order();
}

// A video added later lands at the end of its playlist, so move each one to its place in VIDEOS.
// Items this script did not upload stay after them.
async function order() {
    await checkChannel();
    const state = readJson(STATE, { playlists: {}, videos: {} });
    const videos = await planned([]);
    for (const [format, playlist] of Object.entries(state.playlists)) {
        const items = [];
        let page = '';
        do {
            const { json } = await call(`${API}/playlistItems?part=snippet&maxResults=50&playlistId=${playlist}${page}`);
            items.push(...json.items);
            page = json.nextPageToken ? `&pageToken=${json.nextPageToken}` : '';
        } while (page);
        const wanted = videos.filter((v) => v.format === format)
            .map((v) => items.find((i) => i.snippet.resourceId.videoId === state.videos[v.id]?.videoId))
            .filter(Boolean);
        let moved = 0;
        for (const [position, item] of wanted.entries()) {
            if (items[position] === item) continue;
            const { resourceId } = item.snippet;
            await post(`${API}/playlistItems?part=snippet`, { id: item.id, snippet: { playlistId: playlist, resourceId, position } }, 'PUT');
            items.splice(items.indexOf(item), 1);
            items.splice(position, 0, item);
            moved++;
        }
        console.log(`${format} playlist: ${moved ? `moved ${moved}` : 'already in order'}`);
    }
}
async function publish(names) {
    await checkChannel();
    const state = readJson(STATE, { playlists: {}, videos: {} });
    for (const v of await planned(names)) {
        const done = state.videos[v.id];
        if (!done?.videoId || done.privacy === 'public') continue;
        // An update replaces the whole status block, so send every setting again.
        await post(`${API}/videos?part=status`, { id: done.videoId, status: statusFor('public') }, 'PUT');
        done.privacy = 'public';
        saveState(state);
        console.log(`${v.id}: public`);
    }
}

async function plan(names) {
    for (const v of await planned(names)) {
        console.log(`\n${v.id}${fs.existsSync(v.file) ? '' : ' (NOT BUILT)'}\n  ${v.title}\n  ${v.description.replaceAll('\n', '\n  ')}`);
    }
    console.log(`\nAll: Unlisted first, not made for kids, synthetic content declared, no paid promotion.\nHow-to tags: ${TAGS.join(', ')}`);
}

const [command, ...names] = process.argv.slice(2);
const commands = { login, plan, upload, publish, order };
if (!commands[command]) {
    console.error('Usage: node video/upload.mjs login | plan | upload [name ...] | publish [name ...] | order');
    process.exit(1);
}
try {
    await commands[command](names);
} catch (err) {
    console.error(err.message);
    if (/quotaExceeded|uploadLimitExceeded/.test(err.message)) console.error('Daily limit reached. Run the same command again tomorrow; finished steps are skipped.');
    process.exit(1);
}
