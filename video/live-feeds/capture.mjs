// Captures the screens for "Live feeds". Only looks; nothing on Demo is changed.
import { prepare, recorder, go, hideLive, store, menuButton, isDesktop, sidebar } from '../lib/app.mjs';

const BUSY = ['Sign:', 'TrafficCamera', '@@@', 'Test Operator'];
const ALERTS = ['Warning', 'Watch', 'Road Hazard', 'Flood Gauge', 'Avalanche', 'Level:'];

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.80, -41.31],
        zoom: 11,
        warnings: true
    });
    await go(page, '/');
    const shot = recorder(page, dir);

    // Nautical chart symbols make the map hard to read at video size.
    await page.evaluate((s) => {
        const { map } = eval(s);
        window.seamap = map.getStyle().layers.filter((l) => l.id.startsWith('474-')).map((l) => l.id);
        for (const id of window.seamap) map.setLayoutProperty(id, 'visibility', 'none');
    }, store);

    const look = async (center, zoom, hide) => {
        await hideLive(page, hide);
        await page.evaluate(([s, c, z]) => eval(s).map.jumpTo({ center: c, zoom: z }), [store, center, zoom]);
        await page.waitForTimeout(14000);
    };

    // A live item by name: its id, position and the spot on screen to tap.
    // `needs` skips items whose details are missing, such as an aircraft of unknown registration.
    const find = async (pattern, needs) => {
        const found = await page.evaluate(async ([s, p, needs]) => {
            const { map, worker } = eval(s);
            const re = new RegExp(p);
            for (const f of map.querySourceFeatures('-1')) {
                if (f.geometry.type !== 'Point' || !re.test(f.properties.callsign)) continue;
                if (needs) {
                    const remarks = (await worker.db.get(f.properties.id))?.properties.remarks || '';
                    if (!new RegExp(needs).test(remarks)) continue;
                }
                return { id: f.properties.id, name: f.properties.callsign, at: f.geometry.coordinates };
            }
        }, [store, pattern, needs]);
        if (!found) throw new Error(`no live item matches ${pattern}`);
        console.log(pattern, found.name);
        return found;
    };
    const spotOf = async (item) => {
        const p = await page.evaluate(([s, c]) => { const q = eval(s).map.project(c); return { x: q.x, y: q.y }; }, [store, item.at]);
        return { ...p, width: 0, height: 0 };
    };

    const item = async (prefix, pattern, zoom, hide, scrollTo, needs) => {
        const first = await find(pattern, needs);
        await look(first.at, zoom, hide);
        const now = await find(pattern, needs);
        await shot(`${prefix}-map`, { spot: await spotOf(now), menu: menuButton });
        await go(page, `/cot/${now.id}`, 6000);
        const targets = { title: page.getByText(now.name, { exact: true }).first() };
        // Skip past free text, such as a forecaster's dated greeting.
        if (scrollTo) await page.getByText(scrollTo).first().evaluate((e) => e.scrollIntoView({ block: 'start' }));
        await shot(`${prefix}-open`, targets);
        await go(page, '/', 2000);
    };

    // Find each item from a wide view first, so its tiles are loaded.
    await look([174.80, -41.31], 11, BUSY);
    // A Cook Strait ferry: whichever of these is on the map at the time.
    await item('vessel', '^(KAITAKI|KAIARAHI)$', 12, [...BUSY, ...ALERTS]);
    await look([175.5, -39.0], 6, BUSY);
    await item('aircraft', '^ANZ\\d', 11.5, [...BUSY, ...ALERTS], undefined, 'Registration: ZK[^]*Alt Baro: \\d{4}'); // well in the air, not parked or landing
    await look([174.5, -40.8], 6.5, BUSY);
    await item('alert', '^Heavy Rain', 7.5, [...BUSY, 'Road Hazard', 'Flood Gauge']);
    await look([171.5, -43.6], 6, BUSY);
    await item('avalanche', 'Avalanche Risk: Aoraki', 8, [...BUSY, 'Warning', 'Watch', 'Road Hazard', 'Flood Gauge'], 'Danger by elevation');

    await hideLive(page, []);
    if (isDesktop(page)) {
        // Show where the Channels button is first.
        const channels = sidebar(page, 'Channels');
        await shot('sidebar', { channels });
        await channels.click();
        await page.waitForTimeout(4000);
    } else {
        await go(page, '/menu/channels', 4000);
    }
    const folder = page.getByText('Broadcast', { exact: true });
    await shot('channels', { folder });
    await folder.click();
    await shot('broadcast', { folder }, 2500);
    await go(page, '/', 2000);
}
