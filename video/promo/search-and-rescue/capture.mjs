// Screens for the search and rescue promo, taken from the Demo app with mock.mjs standing in for
// every write. Each exported step takes the app page and saves shot-<n>-<frame>.png.
import fs from 'node:fs';
import { swapText, go, store } from '../../lib/app.mjs';
import { NAME, GUID, world } from './mock.mjs';

export const OUT = new URL('../../out/promo-sar/screens', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

export const POINTS = {
    carpark: [171.62942, -43.03010],
    pack: [171.59330, -43.02730],
    caller2: [171.58366, -43.03328],
    found: [171.58439, -43.02795],
    lz: [171.58116, -43.02911],
    // About 45 minutes' walk from the car park.
    phone: [171.61050, -43.03150]
};

export const shot = async (page, name) => {
    // Rest the pointer somewhere that highlights nothing.
    await page.mouse.move(600, 4);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/shot-${name}.png` });
};

// A ring of points `radius` metres from the centre, for circles.
export function circle([lng, lat], radius, n = 72) {
    return Array.from({ length: n + 1 }, (_, i) => {
        const a = (i / n) * 2 * Math.PI;
        return [lng + (radius * Math.sin(a)) / (111320 * Math.cos((lat * Math.PI) / 180)), lat + (radius * Math.cos(a)) / 110574];
    });
}

// Features that exist only in this browser. Their ids start with "sar-", which is all the map shows.
export async function add(page, features) {
    await page.evaluate(async ([s, features]) => {
        const { worker } = eval(s);
        const now = new Date();
        for (const f of features) {
            await worker.db.add({
                id: f.id, type: 'Feature', path: '/',
                properties: {
                    how: 'm-g', time: now.toISOString(), start: now.toISOString(), stale: new Date(+now + 24 * 3600e3).toISOString(),
                    archived: false, metadata: {}, ...f.properties
                },
                geometry: f.geometry
            }, { skipSave: true, skipMissionLookup: true });
        }
    }, [store, features]);
}
export const removeFeatures = (page, ids) => page.evaluate(async ([s, ids]) => {
    for (const id of ids) await eval(s).worker.db.remove(id).catch(() => {});
}, [store, ids]);

export const point = (id, [lng, lat], properties) => ({
    id, geometry: { type: 'Point', coordinates: [lng, lat, 0] },
    properties: { center: [lng, lat, 0], ...properties }
});
export const marker = (id, at, callsign, color, extra = {}) => point(id, at, { type: 'b-m-p-s-m', callsign, 'marker-color': color, ...extra });
export const person = (id, at, callsign, team, role = 'Team Member', extra = {}) =>
    point(id, at, { type: 'a-f-G-U-C', callsign, group: { name: team, role }, contact: { callsign, endpoint: '*:-1:stcp' }, ...extra });
export const area = (id, ring, callsign, color, extra = {}) => ({
    id, geometry: { type: 'Polygon', coordinates: [ring.map(([x, y]) => [x, y, 0])] },
    properties: {
        type: 'u-d-f', callsign, center: [...ring[0], 0],
        stroke: color, 'stroke-width': 3, 'stroke-opacity': 1, 'stroke-style': 'solid', fill: color, 'fill-opacity': 0.18, ...extra
    }
});

export const view = (page, center, zoom, wait = 6000) => page.evaluate(([s, c, z]) => eval(s).map.jumpTo({ center: c, zoom: z }), [store, center, zoom])
    .then(() => page.waitForTimeout(wait));

// Run once after the app loads.
export async function prepare(page, callsign = 'NZP-CAN-Coord') {
    await page.getByText('Skip for now').click({ timeout: 8000 }).catch(() => {});
    await page.addStyleTag({ content: '::-webkit-scrollbar{display:none} html,body{scrollbar-width:none;overflow:hidden} .maplibregl-ctrl-attrib{display:none!important} .cloudtak-geolocate-heading,.cloudtak-geolocate-dot{display:none!important} .gps-panel-callsign{font-size:13px!important}' });
    const profile = await page.evaluate(async () => (await fetch('/api/profile', { headers: { Authorization: 'Bearer ' + localStorage['CapacitorStorage.token'] } })).json());
    // Never photograph the signed-in user's callsign or email. No position is shared, so the
    // position card gets made-up coordinates.
    await swapText(page, [[profile.username, 'coordinator@example.com'], [profile.tak_callsign, callsign], ['No Fix', '+/- 5 m'], ['0, 0', '-43.5309, 172.6365']]
        .filter(([real, to]) => real && real !== to));
    await onlyStoryItems(page);
}

// Hide live feeds and other Demo users (screen only).
export async function onlyStoryItems(page) {
    await page.evaluate(([s]) => {
        const { map } = eval(s);
        window.sarFilters ||= Object.fromEntries(map.getStyle().layers.filter((l) => l.source === '-1').map((l) => [l.id, map.getFilter(l.id)]));
        const ours = ['any', ['==', ['slice', ['to-string', ['get', 'id']], 0, 4], 'sar-'], ['in', ['get', 'id'], ['literal', window.sarExtra || []]]];
        for (const [id, old] of Object.entries(window.sarFilters)) map.setFilter(id, old ? ['all', old, ours] : ours);
    }, [store]);
}

// Shot 4: the 111 caller's location appears with its accuracy circle, and the map moves to it.
export async function shot4(page) {
    await go(page, '/', 1500);
    await view(page, [171.612, -43.030], 13.2);
    await shot(page, '04-1');
    await add(page, [
        area('sar-ecli-circle', circle(POINTS.carpark, 120), '', '#e03131', { type: 'u-d-c-c', 'stroke-width': 3, 'fill-opacity': 0.16 }),
        marker('sar-ecli', POINTS.carpark, '111 caller', '#e03131', { remarks: '111 caller location, accurate to 120 m' })
    ]);
    await page.waitForTimeout(3000);
    await shot(page, '04-2');
    await view(page, POINTS.carpark, 15.6);
    await shot(page, '04-3');
}

// Shot 5, part 1: the coordinator fills in the new Data Sync and creates it.
export async function shot5form(page) {
    await view(page, POINTS.carpark, 15, 1000);
    await go(page, '/menu/missions/new', 4000);
    await page.getByPlaceholder('Name', { exact: true }).fill(NAME);
    await page.getByPlaceholder('No Description').fill('Two overdue trampers, man and boy. Day walk from Bealey Spur.');
    await page.getByPlaceholder('Filter Channels...').fill('Response - Canterbury');
    await page.waitForTimeout(1500);
    await page.getByText('Response - Canterbury', { exact: true }).first().click();
    await page.waitForTimeout(1500);
    await shot(page, '05-1');
    await page.getByText('Create Data Sync', { exact: true }).last().click();
    await page.waitForTimeout(8000);
}

// Creating or joining a Data Sync also saves a map overlay to the profile. Answer that here, so it
// is not saved on Demo but the app still gets an overlay to draw.
export async function overlays(page) {
    let next = 900000;
    await page.context().route('**/api/profile/overlay**', async (route) => {
        const request = route.request();
        if (request.method() === 'GET') return route.fallback();
        const now = new Date().toISOString();
        const body = request.method() === 'DELETE' ? {} : request.postDataJSON();
        return route.fulfill({
            status: 200, contentType: 'application/json',
            body: JSON.stringify({ id: next++, created: now, updated: now, username: 'coordinator@example.com', pos: 10, frequency: null, iconset: null, styles: [], token: null, active: false, opacity: 1, visible: true, ...body })
        });
    });
}

// Story clock times become real times relative to now, so the app's "5 minutes ago" reads right.
const minutes = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
let storyNow = '07:08';
export const clock = (hhmm) => { storyNow = hhmm; };
export const at = (hhmm) => new Date(Date.now() - (minutes(storyNow) - minutes(hhmm)) * 60000).toISOString();

// The messages on screen come from the table in script.md, in order.
const CALLSIGNS = { Coord: 'NZP-CAN-Coord', Karen: 'LSAR-CAN-Karen', Mike: 'LSAR-CAN-Mike', Tom: 'LSAR-CAN-Tom' };
export const MESSAGES = fs.readFileSync(new URL('script.md', import.meta.url), 'utf8')
    .split('## Messages on screen')[1].split('\n## ')[0].split('\n')
    .filter((l) => /^\| \d+ \|/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
    .map(([n, from, text]) => ({ shot: Number(n), from: CALLSIGNS[from], text }));
const TIMES = { 5: '07:06', 6: '07:11', 10: '08:52', 13: '11:38', 15: '12:24', 17: '13:21' };

// Put everything said up to and including `n` into the Data Sync.
export function say(n, me) {
    const chats = MESSAGES.filter((m) => m.shot <= n).map((m, i) => ({
        id: `sar-chat-${i}`, type: 'Feature', geometry: { type: 'Point', coordinates: [...POINTS.carpark, 0] },
        properties: {
            type: 'b-t-f', callsign: m.from, remarks: m.text, start: at(TIMES[m.shot]), time: at(TIMES[m.shot]), center: [...POINTS.carpark, 0],
            chat: { chatroom: NAME, id: m.from === me?.callsign ? me.uid : `sar-${m.from}`, senderCallsign: m.from, messageId: `sar-msg-${i}` }
        }
    }));
    world.features = [...world.features.filter((f) => f.properties.type !== 'b-t-f'), ...chats];
}
// A marker or area that belongs to the Data Sync.
export function intoSync(feature) {
    const full = {
        type: 'Feature', path: '/', ...feature,
        properties: { how: 'h-g-i-g-o', time: at('07:05'), start: at('07:05'), stale: at('23:59'), archived: true, metadata: {}, ...feature.properties }
    };
    world.features = [...world.features.filter((f) => f.id !== full.id), full];
}
export const refreshSync = async (page) => {
    await page.getByTitle(/refresh/i).last().click();
    await page.waitForTimeout(6000);
};
export const tab = async (page, name) => {
    await page.getByTitle(name, { exact: true }).last().click();
    await page.waitForTimeout(3000);
};

// Shot 5, part 2: the descriptions go into the Data Sync's chat, and "Last seen" onto the map.
export async function shot5sync(page) {
    // The caller stood where the pair were last seen, so that marker would hide "Last seen".
    await removeFeatures(page, ['sar-ecli', 'sar-ecli-circle']);
    say(5);
    intoSync(marker('sar-lastseen', POINTS.carpark, 'Last seen', '#f08c00', { remarks: 'Car park, 0800 yesterday' }));
    await refreshSync(page);
    await tab(page, 'Chats');
    await shot(page, '05-2');
    await go(page, '/', 5000);
    await view(page, POINTS.carpark, 15.6, 5000);
    await shot(page, '05-3');
}
export const openSync = (page) => go(page, `/menu/missions/${GUID}`, 5000);
// Shot 6: the area the phone was last located in, with its time and confidence.
export async function shot6(page) {
    await openSync(page);
    intoSync(area('sar-dli-area', circle(POINTS.phone, 550), '', '#ae3ec9', { type: 'u-d-c-c', 'stroke-style': 'dashed', 'fill-opacity': 0.15 }));
    intoSync(marker('sar-dli', POINTS.phone, 'Phone 0847 yesterday, low confidence', '#ae3ec9',
        { remarks: 'Device location (DLI): last fix 0847 yesterday, accurate to about 550 m. Low confidence. Phone likely flat.' }));
    say(6);
    await refreshSync(page);
    await go(page, '/', 4000);
    await view(page, [171.6190, -43.0315], 14.2);
    await shot(page, '06-1');
    await go(page, '/cot/sar-dli', 5000);
    await shot(page, '06-2');
}
// Shot 7: how far a slow walker could get from "Last seen" in two, four and eight hours. The
// calculation is real; the resulting features stay in this browser.
export async function shot7(page) {
    const [lng, lat] = POINTS.carpark;
    await go(page, '/menu/plugin-sar', 4000);
    await page.locator('#sar-lat').fill(String(lat));
    await page.locator('#sar-lng').fill(String(lng));
    await page.getByRole('button', { name: /^Slow/ }).click();
    const remove = page.getByRole('button', { name: /^Remove 1 h/ });
    if (await remove.count()) await remove.click();
    await page.locator('[data-test=run]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    await shot(page, '07-1');
    await page.locator('[data-test=run]').click();
    await calculated(page);
    await shot7result(page);
}
// The engine's first answer after a quiet spell can time out, so one retry is allowed.
async function calculated(page) {
    const done = () => page.waitForFunction(() => /Calculation finished|The calculation took too long/.test(document.querySelector('.taknz-sar-pane')?.innerText), null, { timeout: 110000 });
    await done();
    const retry = page.getByRole('button', { name: 'Retry' });
    if (await retry.count()) {
        await retry.click();
        await page.waitForTimeout(1000);
        await done();
        if (await retry.count()) throw new Error('SAR planning failed twice');
    }
}
export async function shot7result(page) {
    await page.waitForTimeout(3000);
    await showPaths(page, '/SAR/');
    await page.waitForTimeout(3000);
    await shot(page, '07-2');
    await go(page, '/', 4000);
    await view(page, [171.628, -43.012], 11.55);
    await shot(page, '07-3');
}
// Also show the features filed under `folder`, except the start point, which sits on "Last seen".
export async function showPaths(page, folder) {
    await page.evaluate(async ([s, folder]) => {
        const { worker } = eval(s);
        const all = await worker.db.filter(`path = "${folder}" and properties.callsign != "SAR IPP"`).catch(() => null);
        const list = all ? [...all] : [];
        window.sarExtra = list.map((f) => f.id ?? f).filter(Boolean);
    }, [store, folder]);
    await onlyStoryItems(page);
}
// Shot 8: rain radar, then the forecast timeline. The weather is real, so record it on a day when
// rain is on its way to Arthur's Pass. Frames run from two hours ago to four hours ahead.
export async function shot8(page) {
    await go(page, '/', 3000);
    const bar = page.locator('[data-test=weather-bar]');
    if (!await bar.count()) {
        await page.getByRole('button', { name: 'Weather Controls' }).click();
        await bar.waitFor();
    }
    for (const [layer, wanted] of [['radars', true], ['precip', true], ['precip-global', false], ['clouds', false]]) {
        const button = page.locator(`[data-test=toggle-${layer}]`);
        if ((await button.getAttribute('aria-pressed')) !== String(wanted)) await button.click();
    }
    await view(page, [171.56, -42.95], 7.4, 10000);
    const slider = page.locator('[data-test=slider]');
    for (let step = -12, frame = 1; step <= 24; step += 2, frame++) {
        await slider.fill(String(step));
        await page.waitForTimeout(5000);
        // The timeline shows the real time of day. Show the story's time instead.
        const story = (minutes(storyNow) + step * 10 + 1440) % 1440;
        const time = `${String(Math.floor(story / 60)).padStart(2, '0')}:${String(story % 60).padStart(2, '0')}`;
        await page.locator('[data-test=label-box]').evaluate((box, time) => {
            const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
            for (let node = walk.nextNode(); node; node = walk.nextNode()) node.nodeValue = node.nodeValue.replace(/\d\d:\d\d/, time);
        }, time);
        await shot(page, `08-${String(frame).padStart(2, '0')}`);
    }
    await slider.fill('0');
}
// Shot 11: police in blue, search teams in orange, and the drone's picture moving along the river.
// Each walker goes from the first point to the second over the shot.
export const WALKERS = [
    ['sar-karen', 'LSAR-CAN-Karen', 'Orange', [171.6225, -43.0306], [171.6165, -43.0300]],
    ['sar-mike', 'LSAR-CAN-Mike', 'Orange', [171.6200, -43.0288], [171.6140, -43.0283]],
    ['sar-tom', 'LSAR-CAN-Tom', 'Orange', [171.6215, -43.0262], [171.6170, -43.0248]]
];
const between = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const RIVER = [[171.6140, -43.0192], [171.6050, -43.0184]];
export async function shot11(page, { frames = 50, only } = {}) {
    const { drone, footprint, removeDrone } = await import('./drone.mjs?v=2');
    await go(page, '/', 3000);
    await add(page, [person('sar-uas', [171.6150, -43.0232], 'NZP-CAN-UAS', 'Blue')]);
    await view(page, [171.6140, -43.0240], 14.3);
    for (let i = 0; i < (only ?? frames); i++) {
        const t = i / (frames - 1);
        for (const [id, callsign, team, from, to] of WALKERS) await add(page, [person(id, between(from, to, t), callsign, team)]);
        await drone(page, footprint(between(...RIVER, t)));
        await page.waitForTimeout(i ? 900 : 5000);
        await shot(page, `11-${String(i + 1).padStart(2, '0')}`);
    }
    await removeDrone(page);
}
// Shot 15: the second caller appears, and the coordinator draws a new search area north of the spur.
export const SEARCH2 = [[171.5792, -43.0312], [171.5898, -43.0316], [171.5914, -43.0261], [171.5788, -43.0252]];
const FIELD = [
    ['sar-karen', 'LSAR-CAN-Karen', 'Orange', [171.5938, -43.0276]],
    ['sar-mike', 'LSAR-CAN-Mike', 'Orange', [171.5975, -43.0318]],
    ['sar-tom', 'LSAR-CAN-Tom', 'Orange', [171.5944, -43.0250]]
];
const click = async (page, lngLat) => {
    const p = await page.evaluate(([s, at]) => eval(s).map.project(at), [store, lngLat]);
    await page.mouse.click(p.x, p.y);
};
export async function shot15start(page) {
    say(13);
    intoSync(marker('sar-pack', POINTS.pack, 'Backpack', '#f08c00', { remarks: 'Kea into it. Biscuits, bottle, torch. No PLB.' }));
    await openSync(page);
    await refreshSync(page);
    await go(page, '/', 4000);
    for (const [id, callsign, team, where] of FIELD) await add(page, [person(id, where, callsign, team)]);
    await view(page, [171.5865, -43.0295], 14.9);
    await shot(page, '15-1');
    await add(page, [
        area('sar-caller2-circle', circle(POINTS.caller2, 60), '', '#e03131', { type: 'u-d-c-c' }),
        marker('sar-caller2', POINTS.caller2, '111 caller: heard shouting', '#e03131', { remarks: 'Tramper on Bealey Spur heard yelling to the north, 20 minutes ago' })
    ]);
    await page.waitForTimeout(4000);
    await shot(page, '15-2');
}
export async function shot15draw(page) {
    await page.mouse.click(1178, 38);
    await page.waitForTimeout(2000);
    await shot(page, '15-3');
    await page.getByText('Draw Polygon', { exact: true }).click();
    await page.waitForTimeout(2000);
    for (const [i, corner] of SEARCH2.entries()) {
        await click(page, corner);
        await page.waitForTimeout(1200);
        // Keep the pointer by the last corner, so the shape being drawn stays on screen.
        await page.screenshot({ path: `${OUT}/shot-15-${4 + i}.png` });
    }
}
export async function shot15done(page) {
    // The tick on the drawing bar finishes the shape. Saving it is answered by the mock.
    await page.getByTitle('Finish Drawing').click();
    await page.waitForTimeout(3000);
    await removeFeatures(page, ['sar-caller2-circle']);
    intoSync(area('sar-search2', [...SEARCH2, SEARCH2[0]], 'Priority: north of the spur', '#f08c00', { 'fill-opacity': 0.22 }));
    await add(page, [area('sar-search2', [...SEARCH2, SEARCH2[0]], 'Priority: north of the spur', '#f08c00', { 'fill-opacity': 0.22 })]);
    // Close the panel the app opens for the new shape.
    await go(page, '/', 4000);
    await shot(page, '15-8');
}
// The landing zone is drawn with the GEMA NZEM symbol for a helicopter landing site.
const LZ_ICON = 'bb4df0a6-ca8d-4ba8-bb9e-3deb97ff015e/Infrastructure/INF.33.HelicopterLandingSite.png';
export function landingZone(extra = {}) {
    const lz = marker('sar-lz', POINTS.lz, 'Landing zone', undefined, { remarks: 'Flat, clear, wind from west, 15 x 20 m.', icon: LZ_ICON, ...extra });
    // A marker colour would tint the symbol.
    delete lz.properties['marker-color'];
    // About 1,040 m above sea level. Without a height the marker's panel reads -12 m.
    lz.geometry.coordinates = lz.properties.center = [...POINTS.lz, 1052];
    return lz;
}
// Shot 18: the rescue helicopter comes in from the east and its track closes on the landing zone.
// The icon etl-adsbx gives a rescue helicopter on the live feed.
const HELICOPTER = '66f14976-4b62-4023-8edb-d8d2ebeaa336/Public Safety Air/EMS_ROTOR_RESCUE.png';
const APPROACH = [[171.6330, -43.0392], [171.6120, -43.0350], [171.5950, -43.0318], POINTS.lz];
const along = (path, t) => {
    const i = Math.min(Math.floor(t * (path.length - 1)), path.length - 2);
    return between(path[i], path[i + 1], t * (path.length - 1) - i);
};
const bearing = ([x1, y1], [x2, y2]) => (Math.atan2((x2 - x1) * Math.cos((y1 * Math.PI) / 180), y2 - y1) * 180 / Math.PI + 360) % 360;
export async function shot18(page, { frames = 32, only } = {}) {
    say(17);
    intoSync(landingZone());
    // The search is over, and the area's label would hide Karen and the landing zone.
    world.features = world.features.filter((f) => f.id !== 'sar-search2');
    await openSync(page);
    await refreshSync(page);
    await go(page, '/', 4000);
    await removeFeatures(page, ['sar-uas', 'sar-caller2', 'sar-search2', 'sar-heli', 'sar-heli-track']);
    await add(page, [
        person('sar-karen', POINTS.found, 'LSAR-CAN-Karen', 'Orange'),
        person('sar-tom', [171.57800, -43.02700], 'LSAR-CAN-Tom', 'Orange'),
        person('sar-mike', POINTS.carpark, 'LSAR-CAN-Mike', 'Orange')
    ]);
    await view(page, [171.5975, -43.0315], 14);
    for (let i = 0; i < (only ?? frames); i++) {
        // Stop just short of the marker, so that both can be seen.
        const t = (i / (frames - 1)) * 0.94;
        const here = along(APPROACH, t);
        const flown = [APPROACH[0], ...APPROACH.slice(1, -1).filter((_, n) => (n + 1) / (APPROACH.length - 1) < t), here];
        await add(page, [
            ...(flown.length > 1 && i ? [{
                id: 'sar-heli-track', geometry: { type: 'LineString', coordinates: flown.map(([x, y]) => [x, y, 0]) },
                properties: { type: 'u-d-f', callsign: '', center: [...here, 0], stroke: '#1c7ed6', 'stroke-width': 3, 'stroke-opacity': 0.9, 'stroke-style': 'solid' }
            }] : []),
            point('sar-heli', here, { type: 'a-f-A-C-H', callsign: 'RHT-CAN-01', icon: HELICOPTER, course: bearing(here, along(APPROACH, Math.min(t + 0.02, 1))), speed: 45 })
        ]);
        await page.waitForTimeout(i ? 900 : 5000);
        await shot(page, `18-${String(i + 1).padStart(2, '0')}`);
    }
}
// The app shots are Karen's phone. The photos the searchers add are served from sources/.
export const KAREN = 'LSAR-CAN-Karen';
export const PHOTOS = { pair: 'a1'.repeat(32), pack: 'b2'.repeat(32), clearing: 'c3'.repeat(32) };
export async function photos(page) {
    const file = (hash) => new URL(`sources/photo-${Object.keys(PHOTOS).find((k) => PHOTOS[k] === hash)}.jpeg`, import.meta.url);
    const meta = (hash) => ({
        hash, ext: '.jpeg', name: `${Object.keys(PHOTOS).find((k) => PHOTOS[k] === hash)}.jpeg`,
        size: fs.statSync(file(hash)).size, created: at('08:52')
    });
    await page.context().route(/\/api\/attachment([/?]|$)/, async (route) => {
        if (route.request().method() !== 'GET') return route.fallback();
        const url = new URL(route.request().url());
        const hash = url.pathname.split('/api/attachment/')[1];
        if (hash) return route.fulfill({ status: 200, contentType: 'image/jpeg', body: fs.readFileSync(file(hash)) });
        const items = url.searchParams.getAll('hash').flatMap((h) => h.split(',')).filter((h) => Object.values(PHOTOS).includes(h)).map(meta);
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ total: items.length, items }) });
    });
}
// Switch the page to Karen's phone: phone size, her callsign and position on the position card.
export async function karen(page) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate((callsign) => {
        for (const swap of window.swaps) {
            if (swap[1] === 'NZP-CAN-Coord') swap[1] = callsign;
            if (swap[1] === '-43.5309, 172.6365') swap[1] = '-43.0301, 171.6293';
        }
        const walk = document.createTreeWalker(document.querySelector('.gps-panel-callsign').parentElement.parentElement.parentElement, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node; node = walk.nextNode()) {
            node.nodeValue = node.nodeValue.replace('NZP-CAN-Coord', callsign).replace('-43.5309, 172.6365', '-43.0301, 171.6293');
        }
    }, KAREN);
}
export const me = (page) => page.evaluate(async () => {
    const profile = await (await fetch('/api/profile', { headers: { Authorization: 'Bearer ' + localStorage['CapacitorStorage.token'] } })).json();
    return { callsign: 'LSAR-CAN-Karen', uid: `ANDROID-CloudTAK-${profile.username}` };
});
// Shot 9: Karen joins the Data Sync and everything in it appears on her map.
export async function shot9(page) {
    const FRAME = [171.6190, -43.0312];
    await go(page, '/', 1500);
    await view(page, FRAME, 13.3);
    await shot(page, '09-1');
    await go(page, '/menu/missions', 5000);
    // The first tab lists the Demo profile's own Data Syncs, so switch before any screenshot.
    await page.getByText('Available', { exact: true }).click();
    await page.waitForTimeout(3000);
    // The mock's list entry counts no items; the Data Sync holds three at this point.
    await swapText(page, [['0 Items', '3 Items']]);
    await shot(page, '09-2');
    await page.getByText(NAME, { exact: true }).first().click();
    await page.waitForTimeout(5000);
    const subscribe = page.getByRole('button', { name: 'Subscribe', exact: true });
    await subscribe.scrollIntoViewIfNeeded();
    await shot(page, '09-3');
    await subscribe.click();
    await page.waitForTimeout(8000);
    await page.getByRole('button', { name: 'Make Active' }).click();
    await page.waitForTimeout(3000);
    await go(page, '/', 5000);
    await view(page, FRAME, 13.3);
    await shot(page, '09-4');
    await openSync(page);
    await tab(page, 'Chats');
    await shot(page, '09-5');
}
// A photo a searcher added, as a marker in the Data Sync.
export const photoMarker = (id, at, callsign, color, photo, remarks) =>
    marker(id, at, callsign, color, { remarks, attachments: [PHOTOS[photo]] });
// Shot 10: Mike's photo of the pair arrives in the Data Sync.
export async function shot10(page) {
    say(10, await me(page));
    intoSync(photoMarker('sar-photo-pair', [171.62905, -43.02945], 'Hec and Ricky', '#f08c00', 'pair', 'Taken here before they went in.'));
    await openSync(page);
    await refreshSync(page);
    await tab(page, 'Chats');
    await shot(page, '10-1');
    await go(page, '/', 4000);
    await view(page, [171.6292, -43.0298], 16);
    await shot(page, '10-2');
    await go(page, '/cot/sar-photo-pair', 6000);
    await shot(page, '10-3');
}
// Karen's own position: the arrow and coordinates her phone would show. Nothing is shared.
const ARROW = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2L20 21L12 16.5L4 21Z' fill='#4fc3f7' stroke='#fff' stroke-width='1.8' stroke-linejoin='round'/></svg>";
export async function standing(page, [lng, lat]) {
    await page.evaluate(([s, at, svg]) => {
        const text = `${at[1].toFixed(4)}, ${at[0].toFixed(4)}`;
        const swap = window.swaps.find((w) => w[0] === '0, 0');
        const walk = document.createTreeWalker(document.querySelector('.gps-panel-callsign').parentElement.parentElement.parentElement, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node; node = walk.nextNode()) node.nodeValue = node.nodeValue.replace(swap[1], text);
        swap[1] = text;
        const { map } = eval(s);
        document.getElementById('sar-self')?.remove();
        const p = map.project(at);
        const arrow = document.createElement('div');
        arrow.id = 'sar-self';
        arrow.innerHTML = svg;
        arrow.style.cssText = `position:absolute;left:${p.x - 18}px;top:${p.y - 18}px;width:36px;height:36px;transform:rotate(-70deg);filter:drop-shadow(0 0 1.5px rgba(0,0,0,.7));pointer-events:none`;
        map.getCanvasContainer().appendChild(arrow);
    }, [store, [lng, lat], ARROW]);
}
const clearStanding = (page) => page.evaluate(() => document.getElementById('sar-self')?.remove());
const chatTab = async (page) => {
    await openSync(page);
    await refreshSync(page);
    await tab(page, 'Chats');
};
// Shot 13: Karen takes a Quick Pic of the pack and reports the boot prints.
export async function shot13(page) {
    await go(page, '/', 3000);
    await view(page, POINTS.pack, 15);
    await standing(page, [171.59355, -43.02750]);
    await page.getByTitle('Geometry Editing').click();
    await page.waitForTimeout(2000);
    await shot(page, '13-1');
    await page.getByTitle('Geometry Editing').click().catch(() => {});
    await clearStanding(page);
    say(13, await me(page));
    intoSync(photoMarker('sar-pack', POINTS.pack, 'Backpack', '#f08c00', 'pack', 'Kea into it. Biscuits, bottle, torch. No PLB.'));
    await openSync(page);
    await refreshSync(page);
    await go(page, '/cot/sar-pack', 6000);
    await shot(page, '13-2');
    await chatTab(page);
    await shot(page, '13-3');
}
// Shot 15, on the phone: the new search area reaches Karen.
export async function shot15app(page) {
    const FRAME = [171.5869, -43.0292];
    await go(page, '/', 3000);
    await view(page, FRAME, 13.95);
    await standing(page, [171.5920, -43.0274]);
    await shot(page, '15-app-1');
    say(15, await me(page));
    intoSync(marker('sar-caller2', POINTS.caller2, 'Caller: heard shouting', '#e03131', { remarks: 'Tramper on Bealey Spur heard yelling to the north, 20 minutes ago' }));
    intoSync(area('sar-search2', [...SEARCH2, SEARCH2[0]], 'Priority: north of the spur', '#f08c00', { 'fill-opacity': 0.22 }));
    await openSync(page);
    await refreshSync(page);
    await go(page, '/', 4000);
    await view(page, FRAME, 13.95);
    await standing(page, [171.5920, -43.0274]);
    await shot(page, '15-app-2');
    await clearStanding(page);
}
// Shot 17: Karen reports the pair located, then Tom marks the landing zone with a photo.
export async function shot17(page) {
    say(17, await me(page));
    const all = world.features;
    world.features = all.filter((f) => !(f.properties.type === 'b-t-f' && f.properties.remarks.startsWith('LZ marked')));
    await chatTab(page);
    await shot(page, '17-1');
    world.features = all;
    intoSync(landingZone({ attachments: [PHOTOS.clearing] }));
    await refreshSync(page);
    await shot(page, '17-2');
    // The search is over, and the area's label would hide the markers.
    world.features = world.features.filter((f) => !['sar-search2', 'sar-caller2'].includes(f.id));
    await openSync(page);
    await refreshSync(page);
    await removeFeatures(page, ['sar-search2', 'sar-caller2']);
    await go(page, '/', 4000);
    await view(page, [171.5828, -43.0286], 15);
    await standing(page, POINTS.found);
    await shot(page, '17-3');
    await clearStanding(page);
    await go(page, '/cot/sar-lz', 6000);
    await shot(page, '17-4');
}
// A searcher opens a photo from its marker, for shots 10, 13 and 17.
export async function opened(page, id, name) {
    await go(page, `/cot/${id}`, 6000);
    await page.locator('.attachment-thumb').first().click();
    await page.waitForTimeout(2000);
    // The photo opens in a pane of its own, behind the marker's panel.
    await go(page, '/', 4000);
    await shot(page, name);
    // Its close button, top right of the pane.
    await page.mouse.click(345, 41);
    await page.waitForTimeout(1500);
}
