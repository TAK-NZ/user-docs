// Captures the screens for "Send a message". Sends one question to the RELAY bot, no person.
// Earlier messages in the chat are hidden on screen and never photographed.
import { prepare, recorder, go, menuButton, addPeople, removePeople, isDesktop, sidebar } from '../lib/app.mjs';

export const QUESTION = 'Where is the nearest fire station?';
const BOT = 'RELAY First Responder Bot';

export default async function capture(page, dir) {
    await prepare(page, {
        location: { latitude: -41.3177, longitude: 174.7945 },
        center: [174.7938, -41.3170],
        zoom: 15.4
    });
    await go(page, '/');
    await addPeople(page);
    const shot = recorder(page, dir);

    if (isDesktop(page)) {
        const contacts = sidebar(page, 'Contacts');
        await shot('map', { contacts });
        await contacts.click();
    } else {
        await shot('map', { menu: menuButton });
        await go(page, '/menu', 2000);
        const contacts = page.getByText('Manage and search for contacts', { exact: true });
        await shot('menu', { contacts });
        await contacts.click();
    }
    await page.waitForTimeout(4000);
    // The chat button on RELAY's own row, so no made-up contact is ever picked.
    const start = page.getByText(BOT, { exact: true }).first().locator('xpath=ancestor::*[.//*[@title="Start Chat"]][1]').getByTitle('Start Chat');
    await shot('contacts', { start });

    // Hide the history as soon as it is drawn, before any screenshot. Inline styles are needed:
    // the app's own display rules are !important. Only messages after the first `old` are shown.
    await page.evaluate(() => {
        window.old = Infinity;
        const apply = () => document.querySelectorAll('.w-100.d-flex.my-2').forEach((m, i) => {
            if (i < window.old) { m.style.setProperty('display', 'none', 'important'); delete m.dataset.new; }
            else { m.style.removeProperty('display'); m.dataset.new = '1'; }
        });
        window.history$ = new MutationObserver(apply);
        window.history$.observe(document.body, { subtree: true, childList: true });
        window.apply$ = apply;
    });
    await start.click();
    await page.waitForTimeout(8000);
    await page.evaluate(() => { window.old = document.querySelectorAll('.w-100.d-flex.my-2').length; window.apply$(); });

    // The box opens into an editor when it gets focus.
    const closed = page.getByPlaceholder('Send Message...');
    const cancel = page.getByRole('button', { name: 'Cancel', exact: true }).last();
    if (await cancel.isVisible()) await cancel.click();
    await shot('chat', { box: closed }, 1500);
    await closed.click();
    const editor = page.locator('textarea:visible, [contenteditable="true"]:visible').last();
    await editor.waitFor();
    await page.locator('textarea:focus, [contenteditable="true"]:focus').waitFor();
    await page.waitForTimeout(500);
    for (let i = 1; i <= QUESTION.length; i++) {
        await page.keyboard.type(QUESTION[i - 1]);
        await shot(`type-${String(i).padStart(2, '0')}`, { box: editor }, 40);
    }
    const send = page.getByRole('button', { name: 'Send', exact: true }).last();
    await shot('typed', { send }, 600);
    await send.click();
    const messages = page.locator('.w-100.d-flex.my-2[data-new]');
    await messages.first().waitFor({ timeout: 20000 });
    await shot('sent', { first: messages.first() }, 1500);
    await messages.nth(1).waitFor({ timeout: 90000 });
    await page.waitForTimeout(5000);
    await shot('reply', { answer: messages.last() });
    await page.evaluate(() => window.history$.disconnect());
    await go(page, '/', 5000);
    await shot('after', { menu: menuButton });
    await removePeople(page);
}
