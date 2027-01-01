// Plain text screens for steps that cannot be photographed (emails, passkey setup).
import { playwright, VIEWPORT, SCALE } from './session.mjs';

const ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l3 3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 6-6 12 0 18 6-6 6-12 0-18"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
};

const html = ({ icon, heading, lines }, { width, height }) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;800&display=block" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box }
  body { width:${width}px; height:${height}px; background:#f6f7f9; color:#101418; font-family:Archivo,'Liberation Sans',sans-serif; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:32px; text-align:center }
  svg { width:96px; height:96px; padding:22px; border-radius:50%; background:#ff7a1a; stroke:#fff; stroke-width:1.8; fill:none; stroke-linecap:round; stroke-linejoin:round }
  h1 { font-size:32px; font-weight:800; margin:28px 0 20px; line-height:1.15 }
  ul { list-style:none; width:100%; max-width:640px }
  li { font-size:21px; font-weight:500; line-height:1.3; background:#fff; border:1px solid #dfe3e8; border-radius:14px; padding:16px; margin-top:12px }
</style>
<svg viewBox="0 0 24 24">${ICONS[icon]}</svg><h1>${heading}</h1><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`;

// cards: { name: { icon, heading, lines } }. Saves <name>.png and returns a 'card' focus box for each.
export async function renderCards(cards, dir, { viewport = VIEWPORT, scale = SCALE } = {}) {
    const browser = await playwright().chromium.launch();
    const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
    const meta = {};
    for (const [name, card] of Object.entries(cards)) {
        await page.setContent(html(card, viewport), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `${dir}/${name}.png` });
        meta[name] = { card: { x: viewport.width / 2, y: viewport.height / 2, width: 0, height: 0 } };
    }
    await browser.close();
    return meta;
}
