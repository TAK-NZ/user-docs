// Narration and camera for "Lost your phone". One entry per screen.
export const title = 'Lost your phone?';
export const subtitle = 'Lock it out of your account';
export const speak = {
    'TAK.NZ': 'tack N Z', 'ATAK': 'A tack', 'TAK Aware': 'tack Aware',
    'team.tak.nz': 'team dot tack dot N Z', 'docs.tak.nz': 'docs dot tack dot N Z'
};
export const scenes = [
    { intro: true, say: ['Lost your phone? Here is how to lock it out of your TAK.NZ account.'] },
    { shot: 'other', say: ['On any other device with a web browser, go to team.tak.nz and sign in.', 'Tell your team admin too.'], focus: 'card', zoom: 1 },
    { shot: 'devices', say: ['On your dashboard, under My Devices, tap I lost my phone.'], focus: 'lost', zoom: 1.06, tap: true },
    { shot: 'dialog', say: ['This signs you out everywhere, including on the device you are using now.', 'Whoever has your phone can no longer use your account.'], focus: 'title', zoom: 1 },
    { shot: 'certificate', say: ['If the phone ran ATAK or TAK Aware, you can also revoke its certificate. That cannot be undone.'], focus: 'certificate', zoom: 1, ring: true },
    { shot: 'confirm', say: ['Type your username to confirm.'], focus: 'input', zoom: 1, ring: true },
    { shot: 'confirm', say: ['Then tap Sign me out everywhere.'], focus: 'confirm', zoom: 1, tap: true },
    { shot: 'again', say: ['Now sign in again with your passkey, authenticator app or a recovery code.', 'If those were only on the lost phone, ask your team admin to reset your sign-in.'], focus: 'card', zoom: 1 },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];
export const description = `Lost or stolen phone? Sign yourself out of TAK.NZ everywhere from another device.
Also tell your team admin. They can sign you out too if you cannot sign in.
Full guide: https://docs.tak.nz/getting-started/account-management/`;
