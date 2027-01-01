// Uses the TAK.NZ app screenshots already published in docs/ as video screens.
// Offline maps and the app's own screens cannot be captured in a browser.
import fs from 'node:fs';
import { playwright, VIEWPORT, SCALE } from './session.mjs';

const DOCS = new URL('../../docs/assets/images/app/', import.meta.url).pathname;

// specs: { name: { file, focus: { key: [x, y, width, height] in pixels of the file } } }
// Each image is fitted into the phone frame without stretching. Saves <name>.png and returns the focus boxes.
export async function renderAppShots(specs, dir) {
    const browser = await playwright().chromium.launch();
    const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: SCALE });
    const meta = {};
    for (const [name, { file, focus }] of Object.entries(specs)) {
        const src = `data:image/webp;base64,${fs.readFileSync(DOCS + file).toString('base64')}`;
        await page.setContent(`<body style="margin:0;background:#101418"><img src="${src}" style="position:absolute">`, { waitUntil: 'load' });
        const fit = await page.evaluate(({ width, height }) => {
            const img = document.querySelector('img');
            const k = Math.min(width / img.naturalWidth, height / img.naturalHeight);
            const x = (width - img.naturalWidth * k) / 2;
            const y = (height - img.naturalHeight * k) / 2;
            Object.assign(img.style, { left: `${x}px`, top: `${y}px`, width: `${img.naturalWidth * k}px` });
            return { k, x, y };
        }, VIEWPORT);
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = Object.fromEntries(Object.entries(focus).map(([key, [x, y, width, height]]) =>
            [key, { x: fit.x + x * fit.k, y: fit.y + y * fit.k, width: width * fit.k, height: height * fit.k }]));
    }
    await browser.close();
    return meta;
}
