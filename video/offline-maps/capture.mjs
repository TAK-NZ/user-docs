// Screens for "Offline maps". The map and menu come from the Demo app. The Offline Maps screen
// only exists in the native app, so it is the screenshot published in the docs.
import fs from 'node:fs';
import { prepare, recorder, go, menuButton } from '../lib/app.mjs';
import { renderAppShots } from '../lib/appshots.mjs';

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    const shot = recorder(page, dir);
    await shot('map', { menu: menuButton });
    await go(page, '/menu', 2000);
    const basemaps = page.getByText('Switch between available basemaps', { exact: true });
    await basemaps.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await shot('menu', { basemaps }, 1500);
    await go(page, '/', 1500);
    const offline = await renderAppShots({
        offline: {
            file: 'tak-nz-app-offline-maps.webp',
            focus: {
                basemap: [31, 124, 439, 47],
                badge: [322, 514, 87, 27],
                wifi: [396, 196, 40, 26],
                mobile: [151, 344, 172, 34],
                only: [31, 928, 439, 45]
            }
        }
    }, dir);
    const meta = JSON.parse(fs.readFileSync(`${dir}/meta.json`, 'utf8'));
    fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(Object.assign(meta, offline), null, 1));
}
