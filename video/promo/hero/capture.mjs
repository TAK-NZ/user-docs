// The map on the phone in the tak.nz home page loop: the searchers walking and the drone picture
// moving up the river. Run in a page kept open by lib/driver.mjs, with the search and rescue
// mock.mjs standing in for every write. Saves out/hero/screens/<frame>.png.
import fs from 'node:fs';
import { go, swapText } from '../../lib/app.mjs';
import { add, person, view, prepare, standing } from '../search-and-rescue/capture.mjs';
import { drone, footprint } from '../search-and-rescue/drone.mjs';

const OUT = new URL('../../out/hero/screens', import.meta.url).pathname;

// The shape of the phone's screen in sources/hero.jpeg. Small, so that markers and text stay
// readable once the loop is shrunk into the page.
export const SCREEN = { width: 720, height: 333 };

const VIEW = { center: [171.6136, -43.0217], zoom: 14.0 };
const RIVER = [[171.6122, -43.0201], [171.6068, -43.0196]];
const SELF = [171.6185, -43.0244];
const WALKERS = [
    ['sar-mike', 'LSAR-CAN-Mike', [171.6205, -43.0225], [171.6178, -43.0222]],
    ['sar-tom', 'LSAR-CAN-Tom', [171.6160, -43.0252], [171.6136, -43.0249]]
];

const between = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export async function setup(page) {
    fs.mkdirSync(OUT, { recursive: true });
    await page.setViewportSize(SCREEN);
    await go(page, '/', 3000);
    await prepare(page, 'LSAR-CAN-Karen');
    await swapText(page, [['No Active Data Sync', 'SAR - Arthurs Pass'], ['-43.5309, 172.6365', `${SELF[1].toFixed(4)}, ${SELF[0].toFixed(4)}`]]);
    await view(page, VIEW.center, VIEW.zoom, 8000);
}

// The frames run there and back, so only the outward half is recorded and the loop has no jump.
export async function frames(page, { count = 40, only } = {}) {
    await standing(page, SELF);
    for (let i = 0; i < (only ?? count); i++) {
        const t = i / (count - 1);
        for (const [id, callsign, from, to] of WALKERS) await add(page, [person(id, between(from, to, t), callsign, 'Orange')]);
        await drone(page, footprint(between(...RIVER, t)));
        await page.waitForTimeout(i ? 900 : 6000);
        await page.screenshot({ path: `${OUT}/${String(i + 1).padStart(2, '0')}.png` });
    }
}
