// Desktop version: CloudTAK in a browser window. Same screens as script.mjs, worded for a mouse.
import { speak } from './script.mjs';
export { speak };
export const title = 'Get started';
export const subtitle = 'CloudTAK on your computer';
export const scenes = [
    { intro: true, say: ['Getting started with TAK.NZ: request access, set up your sign-in, and open the map on your computer.'] },
    { shot: 'request', say: ['First, go to team.tak.nz/request-access and enter your email address.', 'If your team gave you a sign-up code, enter it too.'], focus: 'email', zoom: 1, ring: true },
    { shot: 'request', say: ['Then click Continue.'], focus: 'go', zoom: 1, tap: true },
    { shot: 'verify', say: ['Check your email and open the link. Add your name, your team and why you need access.'], focus: 'card', zoom: 1 },
    { shot: 'approval', say: ['A team admin reviews your request. When you are approved, you get a welcome email.'], focus: 'card', zoom: 1 },
    { shot: 'signin', say: ['The link in that email works once, for 24 hours.', 'Choose a password of at least 16 characters, then add a passkey or an authenticator app.', 'Save your recovery codes somewhere safe.'], focus: 'card', zoom: 1 },
    { shot: 'login', say: ['There is nothing to install. CloudTAK runs in your web browser, at map.tak.nz.'], focus: 'button', zoom: 1 },
    { shot: 'login', say: ['Click log in, then sign in with your password, and your passkey or code.'], focus: 'button', zoom: 1, tap: true },
    { shot: 'login', say: ['Allow location and notifications when your browser asks, so your team can see you and reach you.'], focus: 'button', zoom: 1 },
    { shot: 'signedin', say: ['You are on the map.'], focus: 'you', zoom: 1, ring: true },
    { outro: true, say: ['Find more guides at docs.tak.nz.'] }
];
export const description = `How to get a TAK.NZ account and sign in: request access, set up your password and passkey, and open the map in a web browser.
Request access: https://team.tak.nz/request-access
Map in a web browser: https://map.tak.nz
Full guide: https://docs.tak.nz/getting-started/`;
