// Stands in for the server for everything the search and rescue capture would otherwise write.
// The made-up Data Sync lives here, and no change made in the capture browser reaches Demo.
export const GUID = '00000000-0000-4000-8000-0000000005a2';
// Data Sync names may not contain an apostrophe.
export const NAME = "SAR - Arthurs Pass";

// The capture adds to these as the story goes on, then asks the app to refresh.
export const world = { created: false, features: [], logs: [], template: null, blocked: [], mocked: [] };

const mission = () => ({
    ...world.template,
    guid: GUID, name: NAME, description: 'Two overdue trampers, man and boy', chatRoom: '', keywords: ['SAR'],
    creatorUid: 'ANDROID-CloudTAK-a.responder@example.com', createTime: world.createTime ??= new Date().toISOString(),
    groups: ['Response - Canterbury'], contents: [], uids: [], externalData: [], feeds: [], mapLayers: [],
    defaultRole: { permissions: ['MISSION_WRITE', 'MISSION_READ'], type: 'MISSION_SUBSCRIBER' }
});
const OWNER = { permissions: ['MISSION_WRITE', 'MISSION_READ', 'MISSION_DELETE', 'MISSION_SET_ROLE', 'MISSION_MANAGE_FEEDS', 'MISSION_SET_PASSWORD', 'MISSION_UPDATE_GROUPS', 'MISSION_MANAGE_LAYERS'], type: 'MISSION_OWNER' };

export default async function setup(context) {
    await context.route('**/api/**', async (route) => {
        const request = route.request();
        const url = new URL(request.url());
        const path = url.pathname;
        const method = request.method();
        const json = (body) => {
            world.mocked.push(`${method} ${path}`);
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
        };

        // Let through: signing in, renewing the session, and the planning calculation, which stores nothing.
        if (method !== 'GET' && !path.startsWith('/api/login') && !path.startsWith('/api/sar/')) {
            world.blocked.push(`${method} ${path}`);
            if (method === 'POST' && /^\/api\/marti\/mission(s\/[^/]+)?$/.test(path)) {
                world.created = true;
                return json({ ...mission(), token: '', ownerRole: OWNER });
            }
            if (/\/log(\/|$)/.test(path)) return json({});
            return json({ status: 200, message: 'ok' });
        }

        // The Demo user is not on the Response channels, which is where Police and LandSAR would work.
        if (method === 'GET' && path === '/api/marti/group') {
            const response = await route.fetch();
            const body = await response.json();
            body.data.push({ ...body.data[0], name: 'Response - Canterbury', description: 'Emergency services, Canterbury', direction: 'IN', active: true, bitpos: 999 },
                { ...body.data[0], name: 'Response - Canterbury', description: 'Emergency services, Canterbury', direction: 'OUT', active: true, bitpos: 999 });
            return json(body);
        }

        if (method === 'GET' && path === '/api/marti/mission') {
            // Only the made-up Data Sync is listed, never the real ones on Demo.
            const response = await route.fetch();
            const body = await response.json();
            world.template ??= body.items[0];
            return json({ ...body, items: world.created ? [mission()] : [], total: world.created ? 1 : 0 });
        }

        if (path.includes(GUID) || path.includes(encodeURIComponent(NAME))) {
            const rest = path.replace(/^\/api\/marti\/missions\/[^/]+/, '');
            if (rest === '') return json(mission());
            if (rest === '/role') return json(OWNER);
            if (rest === '/cot') return json({ type: 'FeatureCollection', features: world.features });
            if (rest === '/log') return json({ total: world.logs.length, items: world.logs });
            if (rest === '/changes') return json({ type: 'Mission', data: [] });
            if (rest === '/layer') return json({ type: 'MissionLayer', data: [] });
            if (rest === '/subscriptions/roles') return json({ data: [] });
            if (rest === '/invite') return json({ data: [] });
            return json({ total: 0, items: [], data: [] });
        }
        return route.continue();
    });
}
