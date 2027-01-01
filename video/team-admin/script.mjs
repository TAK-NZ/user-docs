// Narration and camera for "Team admins". One entry per screen.
export const title = 'Team admins';
export const subtitle = 'Approve and manage members';
export const speak = { 'TAK.NZ': 'tack N Z', 'QR': 'Q R', 'docs.tak.nz': 'docs dot tack dot N Z' };
export const scenes = [
    { intro: true, say: ['For TAK.NZ team admins: invite people, approve requests and manage your members.'] },
    { shot: 'code', say: ['Your team page has a sign-up code.', 'Copy the link or download the QR code, and share it only with people who belong in your team.'], focus: 'copy', zoom: 1, ring: true },
    { shot: 'pending', say: ['When someone asks to join, your dashboard tells you. Tap Review Tasks.'], focus: 'review', zoom: 1.06, tap: true },
    { shot: 'request', say: ['Each request shows who is asking, which team, and why.', 'Only approve people you know should be in your team.'], focus: 'reason', zoom: 1, ring: true },
    { shot: 'approve', say: ['Check their name and callsign suffix.'], focus: 'suffix', zoom: 1, ring: true },
    { shot: 'approve', say: ['Then tap Approve.', 'If you do not recognise them, tap Deny instead.'], focus: 'approve', zoom: 1, tap: true },
    { shot: 'welcome', say: ['An approved person gets a welcome email with a one-time link to set up their sign-in.', 'The link works for 24 hours.'], focus: 'card', zoom: 1 },
    { shot: 'members', say: ['On your team page, each member has their own action buttons.', 'This one sends the welcome email again.'], focus: 'resend', zoom: 1, ring: true },
    { shot: 'members', say: ['If someone loses their phone, open their devices and use Lost device.'], focus: 'devices', zoom: 1, ring: true },
    { shot: 'members', say: ['Suspend locks an account and revokes its certificates. Use it with care.'], focus: 'suspend', zoom: 1, ring: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];
export const description = `For TAK.NZ team admins: share your sign-up code, approve join requests and manage members in TAK Team Manager.
Full guide: https://docs.tak.nz/getting-started/team-administration/`;
