// Captures the screens for "Channels". The channel list is faked in the browser: every
// Coordination channel starts off, and changes are answered locally and never reach the server.
import { prepare, recorder, go, menuButton, addPeople, removePeople, PEOPLE, isDesktop, onScreen, sidebar } from '../lib/app.mjs';

const ROUTE = '**/api/marti/group**';

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    await removePeople(page);
    const on = new Set();
    let seen = 0;
    const fake = async (route) => {
        const request = route.request();
        seen++;
        if (request.method() !== 'GET') {
            for (const g of request.postDataJSON()) {
                if (g.active) on.add(g.name);
                else on.delete(g.name);
            }
            return route.fulfill({ json: {} });
        }
        const response = await route.fetch();
        const body = await response.json().catch(() => null);
        if (!Array.isArray(body?.data)) return route.fulfill({ response });
        for (const g of body.data) if (g.name.startsWith('Coordination')) g.active = on.has(g.name);
        return route.fulfill({ response, json: body });
    };
    await page.context().route(ROUTE, fake);
    try {
        // Channels are saved from the app's web worker. Stop unless its requests are caught too.
        const [worker] = page.workers();
        const before = seen;
        await worker.evaluate(() => fetch('/api/marti/group?useCache=true').catch(() => {}));
        if (seen === before) throw new Error('worker requests are not intercepted; not touching channels');

        const shot = recorder(page, dir);
        // Load the faked list before the first screenshot.
        await go(page, '/menu/channels', 5000);
        await go(page, '/', 3000);
        if (isDesktop(page)) {
            const channels = sidebar(page, 'Channels');
            await shot('map', { channels });
            await channels.click();
        } else {
            await shot('map', { menu: menuButton });
            await go(page, '/menu');
            // Scroll the menu so the Channels entry sits in the middle of the screen.
            const channels = page.getByText('Channels', { exact: true }).last();
            await channels.evaluate((el) => el.scrollIntoView({ block: 'center' }));
            await shot('menu', { channels }, 1500);
            await channels.click();
        }
        await page.waitForTimeout(4000);
        const folder = page.getByText('Coordination', { exact: true });
        await shot('folders', { folder });
        await folder.click();
        await shot('open', { folder }, 2000);
        const filter = page.getByPlaceholder('Filter').first();
        await shot('search', { filter });
        await filter.pressSequentially('Wellington', { delay: 60 });
        const wellington = page.getByText('Wellington', { exact: true }).first();
        await shot('found', { wellington }, 2500);
        await wellington.click();
        await shot('on', { wellington }, 2500);
        await go(page, '/', 6000);
        const spot = (i) => {
            const [x, y] = onScreen(page, PEOPLE[i].at);
            return { x, y, width: 0, height: 0 };
        };
        await shot('appear-0', { spot: spot(0) }, 1500);
        for (const [i, person] of PEOPLE.entries()) {
            await addPeople(page, [person]);
            await shot(`appear-${i + 1}`, { spot: spot(i) }, 3000);
        }
    } finally {
        await removePeople(page);
        await page.context().unroute(ROUTE, fake);
        // Opening Channels again reloads the real list from the server.
        await go(page, '/menu/channels', 5000);
        await go(page, '/', 2000);
    }
}
