// Narration and camera for "Offline maps". One entry per screen.
export const title = 'Offline maps';
export const subtitle = 'Download before you lose coverage';
export const speak = { 'TAK.NZ': 'tack N Z', 'LINZ': 'linz', 'GB': 'gigabytes', 'One NZ': 'One N Z', 'docs.tak.nz': 'docs dot tack dot N Z' };
export const scenes = [
    { intro: true, say: ['Take your map with you: download it in the TAK.NZ app before you lose coverage.'] },
    { shot: 'map', say: ['The map normally loads over the network.', 'While you still have a good connection, open the main menu.'], focus: 'menu', zoom: 1, tap: true },
    { shot: 'menu', say: ['Tap BaseMaps, then Offline Maps.'], focus: 'basemaps', zoom: 1, tap: true },
    { shot: 'offline', say: ['At the top, choose the basemap. The LINZ topographic map can be downloaded by island.'], focus: 'basemap', zoom: 1, ring: true },
    { shot: 'offline', say: ['To download an island or region, tap the download arrow next to it.', 'Once it is on your phone, it shows Offline.'], focus: 'badge', zoom: 1, ring: true },
    { shot: 'offline', say: ['The North and South Islands are about 1.5 GB each, so use Wi-Fi.', 'Download on Wi-Fi only is on by default.'], focus: 'wifi', zoom: 1, ring: true },
    { shot: 'offline', say: ['Offline maps also help on slow satellite links, like One NZ Satellite or Spark Satellite.', 'The map comes from your phone, leaving the slow link for positions and messages.'], focus: 'mobile', zoom: 1, ring: true },
    { shot: 'offline', say: ['With Offline maps only set to On mobile data, your download is used on mobile data or satellite.'], focus: 'mobile', zoom: 1, ring: true },
    { shot: 'offline', say: ['Only the areas you download work offline. Anywhere else, the map is blank without a connection.', 'Sharing your position and chat still need one.'], focus: 'only', zoom: 1, ring: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];
export const description = `Download maps in the TAK.NZ app so they work with no coverage.
Open BaseMaps, then Offline Maps, and download on Wi-Fi before you deploy.
Also useful on slow satellite links such as One NZ Satellite or Spark Satellite.
Full guide: https://docs.tak.nz/clients/tak-nz-app/#offline-maps`;
