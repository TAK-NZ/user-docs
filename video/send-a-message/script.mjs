// Narration and camera for "Send a message". One entry per screen.
export const title = 'Send a message';
export const subtitle = 'Chat, and ask RELAY';
export const speak = { 'TAK.NZ': 'tack N Z', 'RELAY': 'relay', 'AI': 'A I', 'docs.tak.nz': 'docs dot tack dot N Z' };

export const scenes = [
    { intro: true, say: ['How to send a message in TAK.NZ, and how to ask RELAY, an AI chatbot.'] },
    { shot: 'map', say: ['Open the main menu.'], focus: 'menu', zoom: 1.06, tap: true },
    { shot: 'menu', say: ['Choose Contacts. These are the people who are online on your channels.'], focus: 'contacts', zoom: 1.06, tap: true },
    { shot: 'contacts', say: ['Tap the chat bubble next to a name.', 'We will pick RELAY. It is an AI chatbot on TAK.NZ, not a person.'], focus: 'start', zoom: 1.06, tap: true },
    { shot: 'chat', say: ['Tap the message box.'], focus: 'box', zoom: 1.06, tap: true },
    { typing: 'type-', count: 34, say: ['Type your message. You can ask RELAY in everyday words.'], focus: 'box', zoom: 1 },
    { shot: 'typed', say: ['Then tap Send.'], focus: 'send', zoom: 1.06, tap: true },
    { shot: 'reply', say: ['RELAY uses your position to answer. Here it finds the nearest fire station.', 'A chatbot can be wrong, so check anything important.'], focus: 'answer', zoom: 1 },
    { shot: 'after', say: ['You chat with a person the same way. Keep it short.', 'Chat does not replace the radio, so do not rely on it in an emergency.'], focus: 'menu', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];

export const description = `How to send a message with GeoChat in the TAK.NZ app or CloudTAK, and how to ask RELAY, the TAK.NZ AI chatbot, a question. The other people shown are made up.

More: https://docs.tak.nz/using-tak/geochat/`;
