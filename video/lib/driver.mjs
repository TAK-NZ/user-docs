// Keeps one Demo app page open and runs steps against it, so a capture can be built up and fixed
// without reloading (each load puts the session key at risk).
// Usage: node video/lib/driver.mjs <work-folder> [setup.mjs]
// The setup module's default export is called with the browser context before the app loads.
// Drop <name>.mjs into <work-folder>/cmd: its default export is called with ({ page, saveKey, state }).
// The result or error is written to <name>.out. A file called "stop" closes the browser.
import fs from 'node:fs';
import path from 'node:path';
import { openApp, DESKTOP } from './session.mjs';

const dir = path.resolve(process.argv[2]);
const cmd = path.join(dir, 'cmd');
fs.mkdirSync(cmd, { recursive: true });

const setupFile = process.argv[3] && path.resolve(process.argv[3]);
const setup = setupFile ? (await import(setupFile)).default : undefined;
const app = await openApp({ ...DESKTOP, setup });
const logs = [];
app.page.on('console', (m) => { if (m.type() === 'error') logs.push(m.text().slice(0, 300)); });
const state = { logs };
console.log('ready');

let run = 0;
while (!fs.existsSync(path.join(cmd, 'stop'))) {
    const next = fs.readdirSync(cmd).filter((f) => f.endsWith('.mjs')).sort()[0];
    if (!next) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
    }
    const file = path.join(cmd, next);
    const out = file.replace(/\.mjs$/, '.out');
    // A new name each run, so Node does not reuse a module it has already loaded.
    const copy = path.join(cmd, `.run-${++run}.mjs`);
    fs.renameSync(file, copy);
    let result;
    try {
        const step = await import(copy);
        result = `ok\n${JSON.stringify(await step.default({ ...app, state }), null, 1) ?? ''}`;
    } catch (err) {
        result = `FAILED\n${err.stack}`;
    }
    await app.saveKey().catch(() => {});
    fs.writeFileSync(out, result);
    fs.unlinkSync(copy);
}
await app.saveKey().catch(() => {});
await app.browser.close();
console.log('closed');
