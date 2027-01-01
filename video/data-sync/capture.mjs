// Captures the screens for "Join an incident with Data Sync". Joins a Demo sync and leaves it again.
import { prepare, recorder, go, menuButton, isDesktop, sidebar } from '../lib/app.mjs';

const NAME = 'West Melton Fire';

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    const shot = recorder(page, dir);
    const button = (label) => page.getByText(label, { exact: true }).last();
    let guid;

    try {
        if (isDesktop(page)) {
            const entry = sidebar(page, 'Data Sync');
            await shot('map', { entry });
            await entry.click();
        } else {
            await shot('map', { menu: menuButton });
            await go(page, '/menu', 2000);
            const entry = page.getByText('Real-Time Datasets', { exact: true });
            await shot('menu', { entry });
            await entry.click();
        }
        await page.waitForTimeout(5000);
        const available = page.getByText('Available', { exact: true });
        await shot('subscribed', { available });
        await available.click();
        const mission = page.getByText(NAME, { exact: true }).first();
        await shot('available', { mission }, 3000);
        await mission.click();
        await page.waitForTimeout(6000);
        guid = page.url().match(/missions\/([^/]+)/)[1];
        await shot('info', { channel: page.getByText(/^Coordination - /i).first() });
        await button('Subscribe').scrollIntoViewIfNeeded();
        await shot('subscribe', { subscribe: button('Subscribe') });
        await button('Subscribe').click();
        await page.waitForTimeout(8000);
        await button('Make Active').scrollIntoViewIfNeeded();
        await shot('active', { activate: button('Make Active') });
        await button('Make Active').click();
        await page.waitForTimeout(4000);
        await go(page, '/', 4000);
        await shot('banner', { banner: page.getByText(NAME).first() });
        await go(page, `/menu/missions/${guid}/info`, 5000);
        const layers = page.getByRole('group').getByTitle('Layers');
        await shot('tabs', { layers });
        await layers.click();
        await shot('layers', { item: page.getByText('Drawn Point', { exact: true }) }, 3000);

        // Show the incident's items on the map.
        await go(page, `/menu/missions/${guid}/info`, 4000);
        await page.getByTitle('Zoom to Mission Features').first().click();
        await page.waitForTimeout(3000);
        await go(page, '/', 12000);
        await shot('incident', { menu: menuButton });

        await go(page, `/menu/missions/${guid}/info`, 5000);
        await button('Unsubscribe').scrollIntoViewIfNeeded();
        await shot('leave', { unsubscribe: button('Unsubscribe') });
    } finally {
        if (guid) {
            await go(page, `/menu/missions/${guid}/info`, 5000);
            await button('Unsubscribe').click({ timeout: 10000 });
            await page.waitForTimeout(4000);
        }
        await go(page, '/', 2000);
    }
}
