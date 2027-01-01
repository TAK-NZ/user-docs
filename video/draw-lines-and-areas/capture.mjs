// Captures the screens for "Draw a line or an area". Deletes both shapes afterwards.
import { prepare, recorder, go, featureId, remove, shareToSync } from '../lib/app.mjs';

const NAME = 'Search area';
const LINE = [[95, 330], [190, 345], [300, 372]];
const AREA = [[110, 425], [265, 462], [240, 560], [90, 520]];
const point = ([x, y]) => ({ x, y, width: 0, height: 0 });

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    const shot = recorder(page, dir);
    const made = [];

    const draw = async (tool, points, prefix) => {
        await page.getByTitle('Geometry Editing').click();
        const entry = page.getByText(tool, { exact: true });
        await shot(`${prefix}-tools`, { entry });
        await entry.click();
        await page.waitForTimeout(1500);
        for (const [i, p] of points.entries()) {
            await shot(`${prefix}-${i}`, { spot: point(p) }, 900);
            await page.mouse.click(...p);
        }
        const finish = page.getByTitle('Finish Drawing');
        await shot(`${prefix}-drawn`, { finish }, 1200);
        await finish.click();
        await page.waitForTimeout(3500);
        made.push(featureId(page));
    };

    try {
        await shot('map', { pencil: page.getByTitle('Geometry Editing') });
        await draw('Draw Line', LINE, 'line');
        await shot('line-panel', { length: page.getByText('Length', { exact: true }) });
        await page.getByTitle('Close Menu').last().click();
        await shot('line-done', { pencil: page.getByTitle('Geometry Editing') }, 2000);

        await draw('Draw Polygon', AREA, 'area');
        await shot('area-panel', { area: page.getByText('Area', { exact: true }) });

        const title = page.getByText('New Feature', { exact: true }).first();
        await title.click();
        await page.getByTitle('Edit', { exact: true }).first().click();
        await page.locator('input:focus').waitFor();
        await page.keyboard.press('Control+A');
        await page.keyboard.type(NAME);
        await shot('area-name', { done: page.getByTitle('Done Editing') });
        await page.getByTitle('Done Editing').click();
        const appearance = page.getByTitle('Edit Appearance');
        await shot('area-named', { appearance }, 2000);
        await appearance.click();
        const stroke = page.getByTitle('Orange', { exact: true }).first();
        const fill = page.getByTitle('Orange', { exact: true }).last();
        await shot('stroke', { stroke }, 2000);
        await stroke.click();
        await shot('fill', { fill }, 1500);
        await fill.click();
        const back = page.getByTitle('Back').first();
        await shot('coloured', { back }, 1500);
        await back.click();
        const share = page.getByTitle('Share', { exact: true });
        await shot('area-final', { share }, 2000);
        await share.click();
        await shareToSync(page, shot);
        await page.locator('.modal .btn-close').click();
        await page.waitForTimeout(800);
        await page.getByTitle('Close Menu').last().click();
        await shot('done', { pencil: page.getByTitle('Geometry Editing') }, 4000);
    } finally {
        for (const id of made) await remove(page, id);
    }
}
