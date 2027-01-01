// Loads the real Team Manager web client with every API call answered by made-up data,
// so no account is needed and no real person appears. Nothing reaches the server's API.
import { playwright, VIEWPORT, SCALE, DESKTOP } from './session.mjs';

const SITE = 'https://team.demo.tak.nz';
const team = { id: 1, name: 'Demo Response Team', display_name: 'Demo Response Team', path: 'DMO - Demo Response Team', team_path: 'DMO - Demo Response Team', color: 'Red', callsign_prefix: 'DMO', callsign_name_format: 'first_initial_dot_last', organisation_name: 'Demo Organisation', can_join: true, description: 'Example team for this video' };
const pending = [{
    id: 7, request_type: 'team_access', requester_email: 'alex.example@example.com', requester_first_name: 'Alex', requester_last_name: 'Example',
    team_id: 1, team_name: team.name, team_path: team.path, justification: 'Volunteer with the response team since March.',
    created_at: new Date(Date.now() - 2 * 3600e3).toISOString(), status: 'pending'
}];

export async function openTeamManager({ admin = false, desktop = false } = {}) {
    const user = {
        id: 1, userId: 1, username: 'a.responder@example.com', email: 'a.responder@example.com', firstName: 'Ana', lastName: 'Responder', name: 'Ana Responder',
        takCallsign: 'DMO-A.Responder', takColor: 'Red', takRole: 'Team Member', isAdmin: false, isTeamAdmin: admin,
        groups: ['tak_Coordination - Wellington']
    };
    let requests = pending;
    const ago = (days) => new Date(Date.now() - days * 86400e3).toISOString();
    const device = (clientUid) => ({ clientUid, clientType: 'cloudtak', issuedAt: ago(20), expiresAt: ago(-345), callsign: user.takCallsign, lastEventTime: ago(0), connected: true });
    const member = (id, first, last, role) => {
        const email = `${first[0]}.${last}@example.com`.toLowerCase();
        return { id, first_name: first, last_name: last, username: email, email, role, tak_role: 'Team Member', tak_callsign: `DMO-${first[0]}.${last}`, account_status: 'active', activation_status: 'activated' };
    };
    const members = [member(1, 'Ana', 'Responder', 'admin'), member(2, 'Sam', 'Sample', 'member'), member(3, 'Jo', 'Demo', 'member')];
    const answers = {
        'GET /teams/1': () => ({ team, members }),
        'GET /channels/team/1': () => ({ channels: [] }),
        'GET /teams/1/sub-teams': () => ({ subTeams: [] }),
        'GET /signup-codes/1': () => ({ codes: [{ code: 'DEMO-2345', team_id: 1, created_at: ago(5), expires_at: ago(-25), is_active: true }], code: 'DEMO-2345', signupCode: { code: 'DEMO-2345', team_id: 1, created_at: ago(5), expires_at: ago(-25) } }),
        'GET /auth/me': () => ({ user }),
        'GET /users/me': () => ({ user, teams: [team] }),
        'GET /config/public': () => ({ takAppUrl: 'https://app.tak.nz', cloudTakUrl: 'https://map.tak.nz', deviceManagementEnabled: true, folderSeparator: ' - ' }),
        'GET /config/color-mappings': () => ({ colorMappings: {}, mappings: {} }),
        'GET /channels/descriptions': () => ({ channels: [
            { name: 'tak_Coordination - Wellington', display_name: 'Coordination - Wellington', description: 'All agencies in Wellington' }
        ] }),
        'GET /users/me/authenticators': () => ({ methods: [{ type: 'passkey', name: 'Passkey', label: 'Passkey', addedAt: new Date(Date.now() - 20 * 86400e3).toISOString(), lastUsedAt: new Date().toISOString() }, { type: 'recovery', name: 'Recovery codes', label: 'Recovery codes', addedAt: new Date(Date.now() - 20 * 86400e3).toISOString() }] }),
        'GET /deployments/nav': () => ({}),
        'GET /joint-channels/nav': () => ({}),
        'GET /deployments/requests': () => ({ requests: [] }),
        'GET /joint-channels/approvals': () => ({ approvals: [] }),
        'GET /devices': () => ({ devices: [], pagination: { page: 1, pageSize: 200, total: 0 } }),
        'GET /': () => ({}),
        'GET /teams/my-teams': () => ({ teams: [team], pagination: { page: 1, pageSize: 100, total: 1, totalPages: 1 } }),
        'GET /requests/pending': () => ({ requests: admin ? requests : [] }),
        'GET /device-management/me/devices': () => ({ devices: [device('ANDROID-CloudTAK-a.responder@example.com')] }),
        'GET /device-management/me/cloudtak-sessions': () => ({ total: 2, sessions: [
            { id: 'a', created: ago(3), last_used: ago(0), active: true },
            { id: 'b', created: ago(12), last_used: ago(2), active: false }
        ] }),
        'GET /device-management/me/callsign-status': () => ({ mismatches: [] })
    };

    const browser = await playwright().chromium.launch();
    const context = await browser.newContext(desktop
        ? { viewport: DESKTOP.viewport, deviceScaleFactor: DESKTOP.scale, colorScheme: 'light' }
        : { viewport: VIEWPORT, deviceScaleFactor: SCALE, isMobile: true, hasTouch: true, colorScheme: 'light' });
    const page = await context.newPage();
    const unknown = new Set();
    await page.route('**/api/**', async (route) => {
        const url = new URL(route.request().url());
        const key = `${route.request().method()} ${url.pathname.replace(/^.*\/api/, '')}`;
        const approve = key.match(/^POST \/requests\/(\d+)\/approve$/);
        if (approve) requests = [];
        else if (!answers[key]) unknown.add(key);
        await route.fulfill({ json: answers[key] ? answers[key]() : {} });
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.stack.slice(0, 600)));
    const open = async (path, wait = 3000) => {
        await page.goto(SITE + path, { waitUntil: 'load' });
        await page.waitForTimeout(wait);
    };
    return { browser, page, open, user, unknown, errors };
}
