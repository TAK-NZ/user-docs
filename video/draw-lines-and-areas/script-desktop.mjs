// Desktop version: CloudTAK in a browser window. Same screens as script.mjs, worded for a mouse.
import { speak } from './script.mjs';
export { speak };
export const title = 'Draw lines and areas';
export const subtitle = 'CloudTAK on your computer';

// A tap on the map with no narration of its own.
const corner = (shot) => ({ shot, say: [], focus: 'spot', zoom: 1, tap: true });

export const scenes = [
    { intro: true, say: ['How to draw a line or an area in TAK.NZ.'] },
    { shot: 'map', say: ['Use a line for a route or a boundary, and an area for a search sector or a cordon.', 'Click the pencil at the top right.'], focus: 'pencil', zoom: 1.12, tap: true },
    { shot: 'line-tools', say: ['Choose Draw Line.'], focus: 'entry', zoom: 1.12, tap: true },
    { shot: 'line-0', say: ['Click the map for each point of your line.'], focus: 'spot', zoom: 1, tap: true },
    corner('line-1'),
    corner('line-2'),
    { shot: 'line-drawn', say: ['Then click the tick.'], focus: 'finish', zoom: 1.12, tap: true },
    { shot: 'line-panel', say: ['The panel shows how long your line is.'], focus: 'length', zoom: 1.12 },
    { shot: 'line-done', say: ['For an area, close the panel and click the pencil again.'], focus: 'pencil', zoom: 1.12, tap: true },
    { shot: 'area-tools', say: ['Choose Draw Polygon.'], focus: 'entry', zoom: 1.12, tap: true },
    { shot: 'area-0', say: ['Click each corner of the area.'], focus: 'spot', zoom: 1, tap: true },
    corner('area-1'),
    corner('area-2'),
    corner('area-3'),
    { shot: 'area-drawn', say: ['Click the tick to finish.'], focus: 'finish', zoom: 1.12, tap: true },
    { shot: 'area-panel', say: ['This time the panel shows the size of the area.'], focus: 'area', zoom: 1.12 },
    { shot: 'area-name', say: ['To name it, point at New Feature, then click the pencil. Type the name and click the tick.'], focus: 'done', zoom: 1, tap: true },
    { shot: 'area-named', say: ['To change the colour, click this row.'], focus: 'appearance', zoom: 1.12, tap: true },
    { shot: 'stroke', say: ['Choose a colour for the outline,'], focus: 'stroke', zoom: 1.12, tap: true },
    { shot: 'fill', say: ['and one for the fill.'], focus: 'fill', zoom: 1.12, tap: true },
    { shot: 'coloured', say: ['Go back with the arrow.'], focus: 'back', zoom: 1.12, tap: true },
    { shot: 'area-final', say: ['Unless a Data Sync is active, only you can see your drawings until you share them.', 'Click Share.'], focus: 'share', zoom: 1.06, tap: true },
    { shot: 'syncs', say: ['Choose Data Syncs. Share to a Data Sync rather than a channel.', 'A channel gets a one-off copy. A Data Sync keeps it for everyone, including people who join later.'], focus: 'tab', zoom: 1, ring: true },
    { shot: 'syncs', say: ['Pick the Data Sync for your job. It does not need to be your active one.'], focus: 'sync', zoom: 1, tap: true },
    { shot: 'send', say: ['Then click Share.'], focus: 'send', zoom: 1.06, tap: true },
    { shot: 'done', say: ['Share your line the same way.'], focus: 'pencil', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to draw a line or an area, read its length or size, name it, change its colour and share it to a Data Sync in CloudTAK in a web browser on your computer.

More guides: https://docs.tak.nz/using-tak/shapes/`;
