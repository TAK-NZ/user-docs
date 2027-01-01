// Narration and camera for "Join an incident with Data Sync". One entry per screen.
export const title = 'Join an incident';
export const subtitle = 'Data Sync in TAK.NZ and CloudTAK';
export const speak = { 'TAK.NZ': 'tack N Z', 'docs.tak.nz': 'docs dot tack dot N Z' };

export const scenes = [
    { intro: true, say: ['How to join an incident with Data Sync in TAK.NZ.'] },
    { shot: 'map', say: ['A Data Sync is a shared set of markers, drawings and files for an incident or an exercise.', 'Open the main menu.'], focus: 'menu', zoom: 1.12, tap: true },
    { shot: 'menu', say: ['Choose Data Sync.'], focus: 'entry', zoom: 1.12, tap: true },
    { shot: 'subscribed', say: ['The ones you have joined are listed here. Tap Available to find others.'], focus: 'available', zoom: 1.12, tap: true },
    { shot: 'available', say: ['You only see a Data Sync if you have its channel turned on.', 'Tap the one you want.'], focus: 'mission', zoom: 1.12, tap: true },
    { shot: 'info', say: ['Check that it is the right one, including which channel it belongs to.'], focus: 'channel', zoom: 1.12 },
    { shot: 'subscribe', say: ['Scroll down and tap Subscribe.'], focus: 'subscribe', zoom: 1.12, tap: true },
    { shot: 'active', say: ['Then tap Make Active, so that new markers and drawings are added to this Data Sync.'], focus: 'activate', zoom: 1.12, tap: true },
    { shot: 'banner', say: ['The name at the top of the map shows which Data Sync is active.'], focus: 'banner', zoom: 1.12 },
    { shot: 'tabs', say: ['Open it again to see what is inside. This tab lists the map items.'], focus: 'layers', zoom: 1.12, tap: true },
    { shot: 'layers', say: ['Here there is a restricted area and a point.'], focus: 'item', zoom: 1.12 },
    { shot: 'incident', say: ['Everyone who has joined sees them on the map, and sees changes as they are made.'], focus: 'menu', zoom: 1 },
    { shot: 'leave', say: ['When your part is done, open the Data Sync and tap Unsubscribe.'], focus: 'unsubscribe', zoom: 1.12, tap: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to find a Data Sync for an incident, join it, make it active and leave it again in the TAK.NZ app or CloudTAK.

More about Data Sync: https://docs.tak.nz/data-sync/`;
