// Narration and camera for "Live feeds". One entry per screen.
export const title = 'Live feeds';
export const subtitle = 'Vessels, aircraft and alerts';
export const speak = { 'TAK.NZ': 'tack N Z', 'Live': { ipa: 'laɪv' }, 'MetService': 'Met Service', 'docs.tak.nz': 'docs dot tack dot N Z' };

export const scenes = [
    { intro: true, say: ['Live feeds in TAK.NZ: vessels, aircraft and alerts.'] },
    { shot: 'vessel-map', say: ['TAK.NZ shows more than your own team. Live feeds arrive on the same map.', 'Here is a ship in Cook Strait. Tap it.'], focus: 'spot', zoom: 1.06, tap: true },
    { shot: 'vessel-open', say: ['You see its name, speed and heading, and what it reports about itself.'], focus: 'title', zoom: 1 },
    { shot: 'aircraft-map', say: ['Aircraft with a transponder appear the same way.'], focus: 'spot', zoom: 1.06, tap: true },
    { shot: 'aircraft-open', say: ['The details include the registration, type and altitude.'], focus: 'title', zoom: 1 },
    { shot: 'alert-map', say: ['Official alerts, such as MetService weather warnings, are shaded areas.', 'Tap the icon or the area.'], focus: 'spot', zoom: 1.06, tap: true },
    { shot: 'alert-open', say: ['The alert shows when it starts and ends, and what to do.'], focus: 'title', zoom: 1 },
    { shot: 'avalanche-map', say: ['In the back country, you can also see avalanche danger for each region.'], focus: 'spot', zoom: 1.06, tap: true },
    { shot: 'avalanche-open', say: ['Open a region to see the danger at each elevation.', 'Always read the full forecast on avalanche.net.nz before you go.'], focus: 'title', zoom: 1 },
    { shot: 'channels', say: ['Feeds come through channels. To choose what you see, open Channels, then Broadcast.'], focus: 'folder', zoom: 1.06, tap: true },
    { shot: 'broadcast', say: ['Turn on the feeds you need, and turn off the rest to keep your map clear.'], focus: 'folder', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `Live vessels, aircraft, weather warnings and avalanche forecasts on the TAK.NZ map, and how to choose which feeds you see.

Feed data is shown for guidance only. More about feeds: https://docs.tak.nz/feeds/`;
