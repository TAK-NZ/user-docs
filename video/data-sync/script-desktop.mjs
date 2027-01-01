// Desktop version: CloudTAK in a browser window. Same screens as script.mjs, worded for a mouse.
import { speak } from './script.mjs';
export { speak };
export const title = 'Join an incident';
export const subtitle = 'CloudTAK on your computer';

export const scenes = [
    { intro: true, say: ['How to join an incident with Data Sync in TAK.NZ.'] },
    { shot: 'map', say: ['A Data Sync is a shared set of markers, drawings and files for an incident or an exercise.', 'Click Data Sync on the right.'], focus: 'entry', zoom: 1, tap: true },
    { shot: 'subscribed', say: ['The ones you have joined are listed here. Click Available to find others.'], focus: 'available', zoom: 1.12, tap: true },
    { shot: 'available', say: ['You only see a Data Sync if you have its channel turned on.', 'Click the one you want.'], focus: 'mission', zoom: 1.12, tap: true },
    { shot: 'info', say: ['Check that it is the right one, including which channel it belongs to.'], focus: 'channel', zoom: 1.12 },
    { shot: 'subscribe', say: ['Scroll down and click Subscribe.'], focus: 'subscribe', zoom: 1.12, tap: true },
    { shot: 'active', say: ['Then click Make Active, so that new markers and drawings are added to this Data Sync.'], focus: 'activate', zoom: 1.12, tap: true },
    { shot: 'banner', say: ['The name at the top of the map shows which Data Sync is active.'], focus: 'banner', zoom: 1.12 },
    { shot: 'tabs', say: ['Open it again to see what is inside. This tab lists the map items.'], focus: 'layers', zoom: 1.12, tap: true },
    { shot: 'layers', say: ['Here there is a restricted area and a point.'], focus: 'item', zoom: 1.12 },
    { shot: 'incident', say: ['Everyone who has joined sees them on the map, and sees changes as they are made.'], focus: 'menu', zoom: 1 },
    { shot: 'leave', say: ['When your part is done, open the Data Sync and click Unsubscribe.'], focus: 'unsubscribe', zoom: 1.12, tap: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to find a Data Sync for an incident, join it, make it active and leave it again in CloudTAK in a web browser on your computer.

More about Data Sync: https://docs.tak.nz/data-sync/`;
