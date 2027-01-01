// Captures the screens for "Lost your phone". Team Manager runs on made-up data; nothing is signed out.
import fs from 'node:fs';
import { openTeamManager } from '../lib/teammanager.mjs';
import { renderCards } from '../lib/cards.mjs';
import { DESKTOP } from '../lib/session.mjs';

export const standalone = true;

export default async function capture(dir, { desktop = false } = {}) {
    const meta = await renderCards({
        other: { icon: 'globe', heading: 'Use another device', lines: ['Any web browser will do', 'Go to <b>team.tak.nz</b> and sign in'] },
        again: { icon: 'key', heading: 'Sign in again', lines: ['Use your passkey, authenticator app or a recovery code', 'If they were only on the lost phone, ask your team admin to reset your sign-in'] }
    }, dir, desktop ? DESKTOP : {});

    const tm = await openTeamManager({ desktop });
    const { page } = tm;
    const shot = async (name, targets) => {
        await page.waitForTimeout(900);
        const boxes = {};
        for (const [key, target] of Object.entries(targets)) boxes[key] = await target.boundingBox({ timeout: 10000 });
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = boxes;
    };

    await tm.open('/dashboard');
    const lost = page.getByRole('button', { name: 'I lost my phone' });
    await lost.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('devices', { lost });
    await lost.click();
    const dialog = page.getByRole('dialog');
    await shot('dialog', { title: dialog.getByText('Sign yourself out everywhere') });
    const certificate = dialog.getByText('Revoke a certificate (optional)');
    const input = dialog.locator('input[type=text]').last();
    await input.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await shot('certificate', { certificate });
    await input.fill(tm.user.username);
    const confirm = dialog.getByRole('button', { name: 'Sign me out everywhere' });
    await shot('confirm', { input, confirm });

    await tm.browser.close();
    fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(meta, null, 1));
}
