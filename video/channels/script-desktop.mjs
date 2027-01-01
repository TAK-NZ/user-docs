// Desktop version: CloudTAK in a browser window. Same screens as script.mjs, worded for a mouse.
import { speak } from './script.mjs';
export { speak };
export const title = 'Channels';
export const subtitle = 'CloudTAK on your computer';

export const scenes = [
    { intro: true, say: ['Channels in TAK.NZ: who sees you, and who you see.'] },
    { shot: 'map', say: ['To see another person on the map, you both need to be on the same channel.', 'Click Channels on the right.'], focus: 'channels', zoom: 1, tap: true },
    { shot: 'folders', say: ['Channels are grouped into folders. Click Coordination.'], focus: 'folder', zoom: 1.06, tap: true },
    { shot: 'open', say: ['There is a Coordination channel for each region, and three wider ones.', 'A crossed out eye means a channel is off. Here they are all off.'], focus: 'folder', zoom: 1 },
    { shot: 'search', say: ['To find yours quickly, click the filter and type its name.'], focus: 'filter', zoom: 1, tap: true },
    { shot: 'found', say: ['Here is Wellington. Click it to turn it on.'], focus: 'wellington', zoom: 1, tap: true },
    { shot: 'on', say: ['The open eye means it is on. You now see the people on it, and they see you.'], focus: 'wellington', zoom: 1, ring: true },
    { shot: 'appear-0', say: ['Go back to the map. Within about thirty seconds, they appear as coloured dots.'], focus: 'spot', zoom: 1 },
    { shot: 'appear-1', say: [], focus: 'spot', zoom: 1 },
    { shot: 'appear-2', say: [], focus: 'spot', zoom: 1 },
    { shot: 'appear-3', say: ['Keep on only the channels you need, such as your region and your own team.'], focus: 'spot', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How channels decide who sees you on the map and who you see, and how to turn them on and off in CloudTAK in a web browser on your computer.

More about channels: https://docs.tak.nz/concepts/channels/`;
