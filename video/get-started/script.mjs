// Narration and camera for "Get started". One entry per screen.
export const title = 'Get started';
export const subtitle = 'Request access and sign in';
export const speak = {
    'TAK.NZ': 'tack N Z', 'CloudTAK': 'Cloud tack', 'SSO': 'S S O',
    'team.tak.nz/request-access': 'team dot tack dot N Z, slash request access',
    'app.tak.nz': 'app dot tack dot N Z', 'map.tak.nz': 'map dot tack dot N Z', 'docs.tak.nz': 'docs dot tack dot N Z'
};
export const scenes = [
    { intro: true, say: ['Getting started with TAK.NZ: request access, set up your sign-in, and get the app.'] },
    { shot: 'request', say: ['First, go to team.tak.nz/request-access and enter your email address.', 'If your team gave you a sign-up code, enter it too.'], focus: 'email', zoom: 1, ring: true },
    { shot: 'request', say: ['Then tap Continue.'], focus: 'go', zoom: 1, tap: true },
    { shot: 'verify', say: ['Check your email and open the link. Add your name, your team and why you need access.'], focus: 'card', zoom: 1 },
    { shot: 'approval', say: ['A team admin reviews your request. When you are approved, you get a welcome email.'], focus: 'card', zoom: 1 },
    { shot: 'signin', say: ['The link in that email works once, for 24 hours.', 'Choose a password of at least 16 characters, then add a passkey or an authenticator app.', 'Save your recovery codes somewhere safe.'], focus: 'card', zoom: 1 },
    { shot: 'app', say: ['Next, get the app. Search for TAK.NZ in the App Store or Google Play.', 'Or go to app.tak.nz on your phone for the links.'], focus: 'play', zoom: 1, tap: true },
    { shot: 'app', say: ['You can also use CloudTAK in any web browser, at map.tak.nz.'], focus: 'play', zoom: 1 },
    { shot: 'login', say: ['In the app, choose your TAK.NZ server and tap Sign in with SSO.', 'Sign in with your password, then your passkey or code.'], focus: 'button', zoom: 1, tap: true },
    { shot: 'login', say: ['Allow location and notifications when asked, so your team can see you and reach you.'], focus: 'button', zoom: 1 },
    { shot: 'signedin', say: ['You are on the map.'], focus: 'you', zoom: 1, ring: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];
export const description = `How to get a TAK.NZ account and sign in: request access, set up your password and passkey, and get the app.
Request access: https://team.tak.nz/request-access
App: https://app.tak.nz
Full guide: https://docs.tak.nz/getting-started/`;
