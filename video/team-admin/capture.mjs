// Captures the screens for "Team admins". Team Manager runs on made-up data.
import fs from 'node:fs';
import { openTeamManager } from '../lib/teammanager.mjs';
import { renderCards } from '../lib/cards.mjs';
import { DESKTOP } from '../lib/session.mjs';

export const standalone = true;

export default async function capture(dir, { desktop = false } = {}) {
    const meta = await renderCards({
        welcome: { icon: 'mail', heading: 'They get a welcome email', lines: ['It has a one-time link to set up their sign-in', 'The link works for 24 hours', 'You can resend it'] }
    }, dir, desktop ? DESKTOP : {});

    const tm = await openTeamManager({ admin: true, desktop });
    const { page } = tm;
    const shot = async (name, targets) => {
        await page.waitForTimeout(900);
        const boxes = {};
        for (const [key, target] of Object.entries(targets)) boxes[key] = await target.boundingBox({ timeout: 10000 });
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = boxes;
    };
    const centre = (target) => target.evaluate((e) => e.scrollIntoView({ block: 'center' }));

    await tm.open('/teams/1', 4000);
    const copy = page.getByRole('button', { name: 'Copy URL' });
    await shot('code', { copy });

    await tm.open('/dashboard');
    const review = page.getByText('Review Tasks', { exact: true });
    await centre(review);
    await shot('pending', { review });

    await tm.open('/tasks');
    const reason = page.getByText('Volunteer with the response team since March.');
    const suffix = page.getByLabel('Callsign Suffix');
    await suffix.fill('A.Example');
    await shot('request', { reason });
    const approve = page.getByRole('button', { name: 'Approve' });
    await centre(suffix);
    await shot('approve', { approve, suffix });

    await tm.open('/teams/1', 4000);
    // Seven icons in one row run off a phone screen, and off a 1280 px wide window: show them as
    // two rows (a change the app is due to get).
    await page.locator('button[title="Resend welcome email"]:visible').first().waitFor();
    await page.locator('button[title="Resend welcome email"]').evaluateAll((buttons) => {
        for (const row of buttons.map((b) => b.parentElement)) {
            if (!row.offsetParent) continue;
            Object.assign(row.style, { display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', justifyContent: 'end', gap: '12px' });
            for (const button of row.children) button.style.margin = '0';
        }
    });
    const resend = page.getByRole('button', { name: 'Resend welcome email' }).first();
    await centre(resend);
    const devices = page.getByRole('button', { name: 'View member devices' }).first();
    const suspend = page.getByRole('button', { name: 'Suspend account' }).first();
    await shot('members', { resend, devices, suspend });

    await tm.browser.close();
    fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(meta, null, 1));
}
