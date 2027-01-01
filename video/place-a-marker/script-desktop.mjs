// Desktop version: CloudTAK in a browser window. Same screens as script.mjs, worded for a mouse.
import { speak } from './script.mjs';

export { speak };
export const title = 'Place a marker';
export const subtitle = 'CloudTAK on your computer';

export const scenes = [
    { intro: true, say: ['How to place a marker in TAK.NZ, on your computer.'] },
    { shot: 'map', say: ['A marker puts a point on the map, like a staging area or a hazard.', 'Click the pencil at the top right.'], focus: 'pencil', tap: true },
    { shot: 'tools', say: ['Choose Draw Point.'], focus: 'drawPoint', tap: true },
    { shot: 'draw', say: ['Now click the map where you want the marker.'], focus: 'spot', tap: true },
    { shot: 'panel', say: ['A panel opens on the right.', 'To name your marker, point at New Feature.'], focus: 'title', ring: true },
    { shot: 'name', say: ['Then click the pencil that appears.'], focus: 'edit', tap: true },
    { typing: 'type-', count: 12, say: ['Type a name your team will understand, and click the tick.'], focus: 'done', tap: true },
    { shot: 'named', say: ['Next, choose how it looks. Click this row.'], focus: 'appearance', tap: true },
    { shot: 'appearance', say: ['Choose Custom icon.'], focus: 'custom', tap: true },
    { shot: 'icons', say: ['Select the NZEM symbology set and search for staging.', 'Then click the staging area symbol.'], focus: 'icon', tap: true },
    { shot: 'picked', say: ['Choose white, so the symbol is not tinted.'], focus: 'white', tap: true },
    { shot: 'white', say: ['Go back with the arrow.'], focus: 'back', tap: true },
    { shot: 'details', say: ['Unless a Data Sync is active, only you can see this marker until you share it.', 'Click Share.'], focus: 'share', tap: true },
    { shot: 'syncs', say: ['Choose Data Syncs. Share to a Data Sync rather than a channel.', 'A channel gets a one-off copy. A Data Sync keeps it for everyone, including people who join later.'], focus: 'tab', ring: true },
    { shot: 'syncs', say: ['Pick the Data Sync for your job. It does not need to be your active one.'], focus: 'sync', tap: true },
    { shot: 'send', say: ['Then click Share.'], focus: 'send', tap: true },
    { shot: 'done', say: ['Your marker now belongs to that Data Sync, and everyone who has joined it can see it.'], focus: 'menu' },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to place a marker, name it, give it an NZEM symbol and share it to a Data Sync, using CloudTAK in a web browser on your computer.
More guides: https://docs.tak.nz/using-tak/markers/`;
