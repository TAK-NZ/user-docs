// Usage: node video/capture.mjs [--desktop] <video-folder> [...]
// All folders that need the app share one page load, because each load spends the session key.
import fs from 'node:fs';
import { openApp, DESKTOP } from './lib/session.mjs';
import { go } from './lib/app.mjs';

const desktop = process.argv.includes('--desktop');
const videos = [];
for (const name of process.argv.slice(2).filter((a) => !a.startsWith('--'))) videos.push({ name, ...(await import(`./${name}/capture.mjs`)) });

let app;
const failed = [];
try {
    for (const { name, default: capture, standalone } of videos) {
        const dir = new URL(`./out/${name}${desktop ? '-desktop' : ''}/shots`, import.meta.url).pathname;
        fs.mkdirSync(dir, { recursive: true });
        // Public pages and made-up data only: no session key needed.
        if (!standalone) app ||= await openApp(desktop ? DESKTOP : {});
        try {
            if (standalone) {
                await capture(dir, { desktop });
            } else {
                await go(app.page, '/');
                await capture(app.page, dir, { desktop });
                await app.saveKey();
            }
            console.log(`captured ${name}`);
        } catch (err) {
            failed.push(name);
            console.error(`FAILED ${name}: ${err.message}`);
        }
    }
} finally {
    if (app) {
        await app.saveKey().catch(() => {});
        await app.browser.close();
    }
}
if (failed.length) {
    console.error(`failed: ${failed.join(' ')}`);
    process.exit(1);
}
