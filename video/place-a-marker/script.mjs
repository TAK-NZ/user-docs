// Narration and camera for "Place a marker". One entry per screen.
// say: sentences, shown as captions. speak: how Polly should read words it gets wrong.
// focus: target box (from meta.json) the view zooms to. tap: show a tap ring there at the end.
export const title = 'Place a marker';
export const subtitle = 'TAK.NZ app and CloudTAK';

export const speak = { 'TAK.NZ': 'tack N Z', 'NZEM': 'N Z E M', 'docs.tak.nz': 'docs dot tack dot N Z' };

export const scenes = [
    { intro: true, say: ['How to place a marker in TAK.NZ.'] },
    { shot: 'map', say: ['A marker puts a point on the map, like a staging area or a hazard.', 'Tap the pencil at the top.'], focus: 'pencil', zoom: 1.12, tap: true },
    { shot: 'tools', say: ['Choose Draw Point.'], focus: 'drawPoint', zoom: 1.12, tap: true },
    { shot: 'draw', say: ['Now tap the map where you want the marker.'], focus: 'spot', zoom: 1.12, tap: true },
    { shot: 'panel', say: ['A panel opens for your new marker.', 'To give it a name, tap New Feature.'], focus: 'title', zoom: 1.12, tap: true },
    { shot: 'name', say: ['Then tap the pencil.'], focus: 'edit', zoom: 1.12, tap: true },
    { typing: 'type-', count: 12, say: ['Type a name your team will understand, and tap the tick.'], focus: 'done', zoom: 1, tap: true },
    { shot: 'named', say: ['Next, choose how it looks. Tap this row.'], focus: 'appearance', zoom: 1.12, tap: true },
    { shot: 'appearance', say: ['Choose Custom icon.'], focus: 'custom', zoom: 1.12, tap: true },
    { shot: 'icons', say: ['Select the NZEM symbology set and search for staging.', 'Then tap the staging area symbol.'], focus: 'icon', zoom: 1.12, tap: true },
    { shot: 'picked', say: ['Choose white, so the symbol is not tinted.'], focus: 'white', zoom: 1.12, tap: true },
    { shot: 'white', say: ['Go back with the arrow.'], focus: 'back', zoom: 1.12, tap: true },
    { shot: 'details', say: ['Unless a Data Sync is active, only you can see this marker until you share it.', 'Tap Share.'], focus: 'share', zoom: 1.12, tap: true },
    { shot: 'syncs', say: ['Choose Data Syncs. Share to a Data Sync rather than a channel.', 'A channel gets a one-off copy. A Data Sync keeps it for everyone, including people who join later.'], focus: 'tab', zoom: 1, ring: true },
    { shot: 'syncs', say: ['Pick the Data Sync for your job. It does not need to be your active one.'], focus: 'sync', zoom: 1, tap: true },
    { shot: 'send', say: ['Then tap Share.'], focus: 'send', zoom: 1.06, tap: true },
    { shot: 'done', say: ['Your marker now belongs to that Data Sync, and everyone who has joined it can see it.'], focus: 'menu', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to place a marker, name it, give it an NZEM symbol and share it to a Data Sync, using the TAK.NZ app or CloudTAK.

More guides: https://docs.tak.nz/using-tak/markers/`;
