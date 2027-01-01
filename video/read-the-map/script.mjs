// Narration and camera for "Read the map". One entry per screen.
export const title = 'Read the map';
export const subtitle = 'Positions, callsigns and colours';
export const speak = {
    'TAK.NZ': 'tack N Z', 'FENZ-WGN-T.Tui': 'fenz, Wellington, T Tui', 'FENZ': 'fenz', 'docs.tak.nz': 'docs dot tack dot N Z'
};

export const scenes = [
    { intro: true, say: ['How to read the TAK.NZ map: positions, callsigns and colours.'] },
    { shot: 'map', say: ['You are the light blue arrow. It points the way you are facing.', 'Your own marker is usually in the centre, and has no callsign.'], focus: 'self', zoom: 1.06, ring: true },
    { shot: 'map', say: ['Your card shows your callsign and position. The green icons mean your location is on and being shared.'], focus: 'card', zoom: 1.06, ring: true },
    { shot: 'map', say: ['Every other dot is a person on one of your channels.', 'The colour tells you the job: red is fire and rescue, green is health and ambulance, blue is police.', 'Letters or symbols show the role, such as TL for team leader.', 'Tap a dot to see more.'], focus: 'other', zoom: 1.06, tap: true },
    { shot: 'person', say: ['The callsign tells you who it is: organisation first, then region, then name.', 'So FENZ-WGN-T.Tui is Fire and Emergency, in Wellington.'], focus: 'title', zoom: 1 },
    { shot: 'menu', say: ['To find someone, open the main menu and choose Contacts.'], focus: 'contacts', zoom: 1.06, tap: true },
    { shot: 'contacts', say: ['People who are online are grouped by what they do.', 'Tap a name to open them.'], focus: 'first', zoom: 1.06, tap: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `What the dots, colours and callsigns on the TAK.NZ map mean, and how to find people in Contacts. The people shown are made up.

More: https://docs.tak.nz/concepts/colour-coding/`;
