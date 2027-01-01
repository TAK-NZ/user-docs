// Captures the screens for "Get started": the signed-in map from the Demo app, public pages,
// and text cards for the email and passkey steps.
import fs from 'node:fs';
import { playwright, VIEWPORT, SCALE, DESKTOP } from '../lib/session.mjs';
import { renderCards } from '../lib/cards.mjs';
import { prepare, recorder, go, isDesktop, SELF } from '../lib/app.mjs';

export default async function capture(app, dir) {
    const desktop = isDesktop(app);
    await prepare(app, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(app, '/');
    await recorder(app, dir)('signedin', { you: app.getByText(SELF, { exact: true }).first() });
    const meta = JSON.parse(fs.readFileSync(`${dir}/meta.json`, 'utf8'));

    Object.assign(meta, await renderCards({
        verify: { icon: 'mail', heading: 'Check your email', lines: ['Open the link we send you', 'Enter your name and choose your team', 'Say why you need access'] },
        approval: { icon: 'clock', heading: 'Wait for approval', lines: ['A team admin reviews your request', 'Then you get a welcome email'] },
        signin: { icon: 'key', heading: 'Set up your sign-in', lines: ['A password of at least 16 characters', 'A passkey or an authenticator app', 'Keep your recovery codes somewhere safe'] }
    }, dir, desktop ? DESKTOP : {}));

    const browser = await playwright().chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const page = await browser.newPage(desktop
        ? { viewport: DESKTOP.viewport, deviceScaleFactor: DESKTOP.scale, colorScheme: 'light' }
        : { viewport: VIEWPORT, deviceScaleFactor: SCALE, isMobile: true, hasTouch: true, colorScheme: 'light' });
    const shot = async (name, targets) => {
        const boxes = {};
        for (const [key, target] of Object.entries(targets)) boxes[key] = await target.boundingBox({ timeout: 10000 });
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = boxes;
    };

    await page.goto('https://team.demo.tak.nz/request-access', { waitUntil: 'load' });
    await page.waitForTimeout(5000);
    await shot('request', { email: page.getByPlaceholder('you@organisation.nz'), go: page.getByRole('button', { name: 'Continue' }) });

    if (!desktop) {
        await page.goto('https://app.tak.nz/', { waitUntil: 'load' });
        await page.waitForTimeout(4000);
        // The video is made for when the apps are in the stores: drop the "not yet" notes, and the
        // promo picture, which shows another example callsign.
        await page.evaluate(() => {
            document.querySelectorAll('.download-images, .download-note, .download-preview').forEach((e) => e.remove());
            document.querySelectorAll('.store-badge-link--soon').forEach((e) => e.classList.remove('store-badge-link--soon'));
            document.querySelector('.store-badges').scrollIntoView({ block: 'center' });
        });
        await page.waitForTimeout(800);
        await shot('app', { play: page.getByAltText('Get it on Google Play') });
    }

    await page.goto('https://map.demo.tak.nz/', { waitUntil: 'load' });
    await page.waitForTimeout(8000);
    await shot('login', { button: page.getByRole('button').or(page.getByText(/sign in/i)).first() });

    await browser.close();
    fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(meta, null, 1));
}
