// Captures the screens for "Place a marker". Run: node video/capture.mjs [--desktop] place-a-marker
import { prepare, recorder, shareToSync } from '../lib/app.mjs';

export const NAME = 'Staging area';

export default async function capture(page, dir, { desktop = false } = {}) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    const shot = recorder(page, dir);
    const spot = { x: desktop ? 520 : 285, y: desktop ? 300 : 452, width: 0, height: 0 };

    const pencil = page.getByTitle('Geometry Editing');
    await shot('map', { pencil });
    await pencil.click();
    const drawPoint = page.getByText('Draw Point', { exact: true });
    await shot('tools', { drawPoint });
    await drawPoint.click();
    await shot('draw', { spot }, 2500);
    await page.mouse.click(spot.x, spot.y);
    const title = page.getByText('New Feature', { exact: true }).first();
    await shot('panel', { title }, 4000);
    // With a mouse the pencil appears on hover; on a phone it takes a tap.
    await (desktop ? title.hover() : title.click());
    const edit = page.getByTitle('Edit', { exact: true }).first();
    await shot('name', { edit });
    await edit.click();
    const done = page.getByTitle('Done Editing');
    await page.locator('input:focus').waitFor();
    await page.keyboard.press('Control+A');
    for (let i = 1; i <= NAME.length; i++) {
        await page.keyboard.type(NAME[i - 1]);
        await shot(`type-${String(i).padStart(2, '0')}`, { done }, 60);
    }
    await done.click();
    const appearance = page.getByTitle('Edit Appearance');
    await shot('named', { appearance }, 2000);
    const id = page.url().match(/cot\/([^/?#]+)/)[1];
    await appearance.click();
    const custom = page.getByRole('radio', { name: 'Custom icon' });
    await shot('appearance', { custom }, 2000);
    await custom.click();
    await page.waitForTimeout(2000);
    await page.locator('select').first().selectOption({ label: 'GEMA NZEM Symbology Set' });
    await page.getByPlaceholder('Filter icons').fill('Staging');
    const icon = page.getByTitle('OP.10.StagingArea');
    await shot('icons', { icon }, 3000);
    await icon.click();
    // Marker colour tints a custom icon; white keeps the symbol as designed.
    const white = page.getByTitle('White', { exact: true });
    await shot('picked', { white }, 2000);
    await white.click();
    const back = page.getByTitle('Back').first();
    await shot('white', { back }, 2000);
    await back.click();
    const share = page.getByTitle('Share', { exact: true });
    await shot('details', { share }, 2500);
    await share.click();
    await shareToSync(page, shot);
    await page.locator('.modal .btn-close').click();
    const close = page.getByTitle('Close Menu').last();
    await page.waitForTimeout(800);
    await close.click();
    const menu = { x: 338, y: 26, width: 28, height: 24 };
    await shot('done', { menu }, 5000);

    // Remove the marker from the Demo profile again.
    await page.evaluate((to) => document.querySelector('#app').__vue_app__.config.globalProperties.$router.push(to), `/cot/${id}`);
    await page.getByTitle('Delete', { exact: true }).first().click({ timeout: 10000 });
    await page.waitForTimeout(1500);
    const confirm = page.locator('.modal .btn-danger');
    if (await confirm.count()) await confirm.first().click();
    await page.waitForTimeout(3000);
}
