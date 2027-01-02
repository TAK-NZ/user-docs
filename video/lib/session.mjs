// Opens the Demo app (phone viewport) with a saved session key and keeps the rotated key.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export function playwright() {
    try { return require('playwright'); } catch {
        return require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
    }
}

const DIR = path.join(os.homedir(), '.cloudtak');
const GIVEN = path.join(DIR, 'demo-session.json');
const LIVE = path.join(DIR, 'demo-session.live.json');
export const VIEWPORT = { width: 390, height: 690 };
export const SCALE = 3;
// A desktop browser window for the landscape videos.
export const DESKTOP = { viewport: { width: 1280, height: 720 }, scale: 1.5 };

function loadKey() {
    const files = [GIVEN, LIVE].filter((f) => fs.existsSync(f))
        .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
    return JSON.parse(fs.readFileSync(files[0], 'utf8'));
}

// setup(context) runs before the app loads, for example to intercept requests.
export async function openApp({ viewport = VIEWPORT, scale = SCALE, setup } = {}) {
    const key = loadKey();
    const browser = await playwright().chromium.launch({
        args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
    });
    // The capture helpers reach the app's map from inside the page, which its security policy blocks.
    const context = await browser.newContext({ viewport, deviceScaleFactor: scale, colorScheme: 'light', bypassCSP: true, ...(setup && { serviceWorkers: 'block' }) });
    await setup?.(context);
    await context.addInitScript((k) => {
        if (sessionStorage.getItem('seeded')) return;
        localStorage.setItem('CapacitorStorage.token', k.token);
        localStorage.setItem('CapacitorStorage.refresh', k.refresh);
        sessionStorage.setItem('seeded', '1');
    }, key);
    const page = await context.newPage();
    const saveKey = async () => {
        const now = await page.evaluate(() => ({
            token: localStorage.getItem('CapacitorStorage.token'),
            refresh: localStorage.getItem('CapacitorStorage.refresh'),
            serverUrl: location.origin
        }));
        if (now.token && now.refresh) fs.writeFileSync(LIVE, JSON.stringify(now), { mode: 0o600 });
    };
    await page.goto(key.serverUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => {
        try {
            const app = document.querySelector('#app').__vue_app__;
            return !!app.config.globalProperties.$pinia._s.get('cloudtak').map.getStyle().layers.length;
        } catch { return false; }
    }, null, { timeout: 120000 });
    await saveKey();
    return { browser, page, saveKey };
}
