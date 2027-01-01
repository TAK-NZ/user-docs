// Captures the screens for "Read the map". The other people are made up and exist only in this
// browser: they are added to the app's local store and never sent to the server.
import { prepare, recorder, go, hideLive, store, menuButton, addPeople, removePeople, PEOPLE, isDesktop, onScreen, sidebar } from '../lib/app.mjs';

const point = (x, y) => ({ x, y, width: 0, height: 0 });

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    await hideLive(page, ['Warning', 'Watch', 'Sign:', 'TrafficCamera']);
    const shot = recorder(page, dir);

    await addPeople(page);
    const self = await page.evaluate((s) => { const p = eval(s).map.project([174.7945, -41.3177]); return { x: p.x, y: p.y }; }, store);
    const card = page.getByText('-41.3177, 174.7945', { exact: true });
    const other = point(...onScreen(page, PEOPLE[0].at));
    await shot('map', { self: point(self.x, self.y), card, other, menu: menuButton }, 6000);

    await go(page, '/cot/demo-1', 5000);
    await shot('person', { title: page.getByText(PEOPLE[0].callsign, { exact: true }).first() });

    if (isDesktop(page)) {
        await go(page, '/', 3000);
        const contacts = sidebar(page, 'Contacts');
        await shot('menu', { contacts });
        await contacts.click();
    } else {
        await go(page, '/menu', 2000);
        const contacts = page.getByText('Manage and search for contacts', { exact: true });
        await shot('menu', { contacts });
        await contacts.click();
    }
    await page.waitForTimeout(4000);
    await shot('contacts', { first: page.getByText(PEOPLE[0].callsign, { exact: true }).first() });
    await go(page, '/', 2000);
    await removePeople(page);
}
