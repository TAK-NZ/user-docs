// Shared capture helpers: anonymise, calm the map, and save screens with tap-target boxes.
import fs from 'node:fs';

export const store = `document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('cloudtak')`;

export const SELF = 'DMO-A.Responder';
export const EMAIL = 'a.responder@example.com';

// Made-up people near the example position, as [x, y] on the screen.
export const PEOPLE = [
    { id: 'demo-1', callsign: 'FENZ-WGN-T.Tui', name: 'Red', role: 'Team Lead', at: [130, 245] },
    { id: 'demo-2', callsign: 'AMB-WGN-K.Kea', name: 'Green', role: 'Medic', at: [275, 285] },
    { id: 'demo-3', callsign: 'NZP-WGN-W.Weka', name: 'Blue', role: 'Team Member', at: [145, 455] }
];

// The app draws the user's own position as a dot in the team colour, which looks like another
// person. The videos show it as a light blue arrow pointing the way the user faces.
const ARROW = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2L20 21L12 16.5L4 21Z' fill='#4fc3f7' stroke='#fff' stroke-width='1.8' stroke-linejoin='round'/></svg>";
const SELF_STYLE = `.cloudtak-geolocate-heading{display:none!important}
.cloudtak-geolocate-dot{background:url("data:image/svg+xml,${encodeURIComponent(ARROW)}") center/contain no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;width:36px!important;height:36px!important;left:-9px!important;top:-9px!important;transform:rotate(40deg);filter:drop-shadow(0 0 1.5px rgba(0,0,0,.7))}
/* The example callsign is a few pixels too wide for the position card. */
.gps-panel-callsign{font-size:13px!important}`;

export const isDesktop = (page) => page.viewportSize().width > 800;
// Positions are written for the phone screen. On desktop, spread them around the window's centre.
export const onScreen = (page, [x, y]) => (isDesktop(page) ? [640 + (x - 195) * 1.7, 360 + (y - 345) * 1.5] : [x, y]);
// The desktop window has a sidebar button for most menu entries.
export const sidebar = (page, title) => page.getByTitle(title, { exact: true }).first();

// Replace text everywhere in the DOM, including later re-renders.
export async function swapText(page, swaps) {
    await page.evaluate((swaps) => {
        const walk = () => {
            const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let n;
            while ((n = w.nextNode())) {
                for (const [real, to] of window.swaps) if (n.nodeValue.includes(real)) n.nodeValue = n.nodeValue.replaceAll(real, to);
            }
        };
        const first = !window.swaps;
        window.swaps = [...(window.swaps || []), ...swaps];
        walk();
        if (first) new MutationObserver(walk).observe(document.body, { subtree: true, childList: true, characterData: true });
    }, swaps);
}

// Put made-up people on the map and in Contacts. They exist only in this browser and are never sent.
export async function addPeople(page, people = PEOPLE) {
    people = people.map((p) => ({ ...p, at: onScreen(page, p.at) }));
    await page.evaluate(async ([s, people]) => {
        const { map, worker } = eval(s);
        const now = new Date();
        for (const t of people) {
            const { lng, lat } = map.unproject(t.at);
            await worker.db.add({
                id: t.id, type: 'Feature', path: '/',
                properties: {
                    type: 'a-f-G-U-C', how: 'm-g', callsign: t.callsign, group: { name: t.name, role: t.role },
                    // An endpoint is what gives a contact its chat button.
                    contact: { callsign: t.callsign, endpoint: '*:-1:stcp' },
                    time: now.toISOString(), start: now.toISOString(), stale: new Date(+now + 3600e3).toISOString(),
                    center: [lng, lat, 0], archived: false, metadata: {}
                },
                geometry: { type: 'Point', coordinates: [lng, lat, 0] }
            }, { skipSave: true, skipMissionLookup: true });
        }
    }, [store, people]);
}

export async function removePeople(page) {
    await page.evaluate(async ([s, ids]) => {
        for (const id of ids) await eval(s).worker.db.remove(id).catch(() => {});
    }, [store, PEOPLE.map((p) => p.id)]);
}

export async function prepare(page, { center, zoom, location, warnings = false }) {
    await page.getByText('Skip for now').click({ timeout: 2000 }).catch(() => {});
    await page.addStyleTag({ content: '::-webkit-scrollbar{display:none} html,body{scrollbar-width:none;overflow:hidden} .maplibregl-ctrl-attrib{display:none!important}' });
    await page.addStyleTag({ content: SELF_STYLE });
    const profile = await page.evaluate(async () => (await fetch('/api/profile', { headers: { Authorization: 'Bearer ' + localStorage['CapacitorStorage.token'] } })).json());
    // Never photograph the signed-in user's callsign or email.
    await swapText(page, [[profile.username, EMAIL], [profile.tak_callsign, SELF]].filter(([real, to]) => real && real !== to));
    await page.context().grantPermissions(['geolocation']);
    await page.context().setGeolocation({ ...location, accuracy: 8 });
    await page.evaluate(([s, c, z]) => eval(s).map.jumpTo({ center: c, zoom: z }), [store, center, zoom]);
    await page.waitForTimeout(12000);
    if (!warnings) await hideWarnings(page);
}

export function recorder(page, dir) {
    const meta = {};
    return async function shot(name, targets = {}, wait = 900) {
        await page.waitForTimeout(wait);
        const boxes = {};
        for (const [key, t] of Object.entries(targets)) {
            boxes[key] = t.x !== undefined ? t : await t.boundingBox({ timeout: 5000 });
            if (!boxes[key]) throw new Error(`${name}: no box for ${key}`);
        }
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = boxes;
        fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(meta, null, 1));
    };
}

// Move between app screens without reloading.
export async function go(page, path, wait = 3000) {
    await page.evaluate((p) => { document.querySelector('#app').__vue_app__.config.globalProperties.$router.push(p); }, path);
    await page.waitForTimeout(wait);
}

// The main menu button, whose position is used as a resting point for the camera.
export const menuButton = { x: 338, y: 26, width: 28, height: 24 };

// Hide live feed items whose name contains one of these words (screen only, nothing is changed on the server).
export async function hideLive(page, words) {
    await page.evaluate(([s, words]) => {
        const { map } = eval(s);
        window.liveFilters ||= Object.fromEntries(map.getStyle().layers.filter((l) => l.source === '-1').map((l) => [l.id, map.getFilter(l.id)]));
        const not = ['!', ['any', ...words.map((w) => ['in', w, ['to-string', ['get', 'callsign']]])]];
        for (const [id, old] of Object.entries(window.liveFilters)) {
            map.setFilter(id, words.length ? (old ? ['all', old, not] : not) : old);
        }
    }, [store, words]);
}

// Live weather warnings tint the whole map, so leave them off screens that are not about feeds.
export const hideWarnings = (page) => hideLive(page, ['Warning', 'Watch']);

export const featureId = (page) => page.url().match(/cot\/([^/?#]+)/)[1];

// Remove something the capture drew from the Demo profile (it goes to Recently Deleted).
export async function remove(page, id) {
    await go(page, `/cot/${id}`, 2000);
    await page.getByTitle('Delete', { exact: true }).first().click({ timeout: 10000 });
    await page.waitForTimeout(1500);
    const confirm = page.locator('.modal .btn-danger');
    if (await confirm.count()) await confirm.first().click();
    await page.waitForTimeout(3000);
    await go(page, '/', 1500);
}

// In the open Share dialog: pick a Data Sync, which need not be the active one. Share is
// photographed but never pressed, so nothing is sent.
const DEMO_SYNC = 'Esk Valley - Cyclone Gabrielle';
export const EXAMPLE_SYNC = 'Kilbirnie Exercise';
export async function shareToSync(page, shot) {
    await swapText(page, [[DEMO_SYNC, EXAMPLE_SYNC]]);
    // The first tab lists other users, so switch tabs before any screenshot.
    const tab = page.locator('.modal').getByTitle('Data Syncs', { exact: true });
    await tab.click();
    const sync = page.locator('.modal').getByText(EXAMPLE_SYNC, { exact: true });
    await shot('syncs', { tab, sync }, 2500);
    await sync.click();
    await shot('send', { send: page.getByTitle('Share to Selected') });
}
