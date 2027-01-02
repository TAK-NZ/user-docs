// A drone video drawn on the map, the way CloudTAK draws a stream that carries KLV telemetry
// (CloudTAK app/src/lib/video-map.ts): the picture inside its footprint, a white outline, a dashed
// ray from the camera and the camera badge. There is no live stream here. The picture is LINZ
// aerial imagery of the ground inside the footprint, so it lines up with the map.
import { store } from '../../lib/app.mjs';
const LINZ_AERIAL = 12;
// Tabler "drone" icon, as CloudTAK draws it for a small UAS.
const ICON = ['M10 10h4v4h-4z', 'M10 10l-3.5 -3.5', 'M9.96 6a3.5 3.5 0 1 0 -3.96 3.96', 'M14 10l3.5 -3.5', 'M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96',
    'M14 14l3.5 3.5', 'M14.04 18a3.5 3.5 0 1 0 3.96 -3.96', 'M10 14l-3.5 3.5', 'M6 14.04a3.5 3.5 0 1 0 3.96 3.96'];
const offset = ([lng, lat], east, north) => [lng + east / (111320 * Math.cos((lat * Math.PI) / 180)), lat + north / 110574];
// A camera south of the ground it looks at, facing north: wider at the far edge than the near one.
export function footprint(centre) {
    return {
        centre,
        corners: [offset(centre, -290, 180), offset(centre, 290, 180), offset(centre, 210, -170), offset(centre, -210, -170)],
        sensor: offset(centre, 60, -430)
    };
}
export async function drone(page, { centre, corners, sensor }) {
    await page.evaluate(async ([s, id, paths, centre, corners, sensor]) => {
        const { map } = eval(s);
        const sar = (window.sarDrone ||= { tiles: new Map() });
        if (!sar.url) {
            const auth = { Authorization: 'Bearer ' + localStorage['CapacitorStorage.token'] };
            sar.url = (await (await fetch(`/api/basemap/${id}`, { headers: auth })).json()).url;
        }
        const Z = 17, N = 2 ** Z;
        const world = ([lng, lat]) => [((lng + 180) / 360) * N * 256, ((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * N * 256];
        const quad = corners.map(world);
        const xs = quad.map((p) => p[0]), ys = quad.map((p) => p[1]);
        const left = Math.floor(Math.min(...xs) / 256), right = Math.floor(Math.max(...xs) / 256);
        const top = Math.floor(Math.min(...ys) / 256), bottom = Math.floor(Math.max(...ys) / 256);
        const source = new OffscreenCanvas((right - left + 1) * 256, (bottom - top + 1) * 256);
        const draw = source.getContext('2d', { willReadFrequently: true });
        for (let x = left; x <= right; x++) for (let y = top; y <= bottom; y++) {
            const key = `${x}/${y}`;
            if (!sar.tiles.has(key)) {
                // An occasional tile fetch fails, so try a few times.
                let res;
                for (let attempt = 1; !res?.ok; attempt++) {
                    res = await fetch(sar.url.replace(/\{\$?z\}/, Z).replace(/\{\$?x\}/, x).replace(/\{\$?y\}/, y)).catch(() => undefined);
                    if (!res?.ok) {
                        if (attempt === 4) throw new Error(`Aerial tile ${res?.status ?? 'not fetched'}`);
                        await new Promise((r) => setTimeout(r, 2000 * attempt));
                    }
                }
                sar.tiles.set(key, await createImageBitmap(await res.blob()));
            }
            draw.drawImage(sar.tiles.get(key), (x - left) * 256, (y - top) * 256);
        }
        const from = draw.getImageData(0, 0, source.width, source.height);
        const width = 960, height = 540;
        const canvas = (sar.canvas ||= Object.assign(document.createElement('canvas'), { width, height }));
        const context = canvas.getContext('2d');
        const to = context.createImageData(width, height);
        const [tl, tr, br, bl] = quad;
        for (let j = 0; j < height; j++) {
            const v = j / (height - 1);
            for (let i = 0; i < width; i++) {
                const u = i / (width - 1);
                const px = (1 - v) * ((1 - u) * tl[0] + u * tr[0]) + v * ((1 - u) * bl[0] + u * br[0]) - left * 256;
                const py = (1 - v) * ((1 - u) * tl[1] + u * tr[1]) + v * ((1 - u) * bl[1] + u * br[1]) - top * 256;
                const a = (Math.floor(py) * source.width + Math.floor(px)) * 4;
                const b = (j * width + i) * 4;
                for (let k = 0; k < 3; k++) to.data[b + k] = from.data[a + k];
                to.data[b + 3] = 255;
            }
        }
        context.putImageData(to, 0, 0);
        const feature = (kind, geometry) => ({ type: 'Feature', properties: { kind }, geometry });
        const shapes = {
            type: 'FeatureCollection', features: [
                feature('outline', { type: 'LineString', coordinates: [...corners, corners[0]] }),
                feature('ray', { type: 'LineString', coordinates: [sensor, centre] }),
                feature('centre', { type: 'Point', coordinates: centre }),
                feature('sensor', { type: 'Point', coordinates: sensor })
            ]
        };
        if (map.getSource('sar-drone')) {
            map.getSource('sar-drone').setData(shapes);
            const picture = map.getSource('sar-drone-picture');
            picture.setCoordinates(corners);
            picture.play();
            picture.pause();
            return;
        }
        if (!map.hasImage('sar-drone-badge')) {
            const size = 72, badge = new OffscreenCanvas(size, size).getContext('2d');
            badge.beginPath();
            badge.arc(36, 36, 33, 0, Math.PI * 2);
            badge.fillStyle = '#2b8cff';
            badge.fill();
            badge.lineWidth = 4;
            badge.strokeStyle = '#ffffff';
            badge.stroke();
            const icon = size * 0.65;
            badge.translate(36 - icon / 2, 36 - icon / 2);
            badge.scale(icon / 24, icon / 24);
            badge.lineWidth = 1.8;
            badge.lineCap = badge.lineJoin = 'round';
            for (const path of paths) badge.stroke(new Path2D(path));
            map.addImage('sar-drone-badge', badge.getImageData(0, 0, size, size), { pixelRatio: 2 });
        }
        const below = map.getStyle().layers.find((l) => l.source === '-1')?.id;
        map.addSource('sar-drone', { type: 'geojson', data: shapes });
        map.addSource('sar-drone-picture', { type: 'canvas', canvas, coordinates: corners, animate: true });
        map.addLayer({ id: 'sar-drone-picture', type: 'raster', source: 'sar-drone-picture', paint: { 'raster-opacity': 0.92, 'raster-fade-duration': 0 } }, below);
        const layer = (kind, type, more) => map.addLayer({ id: `sar-drone-${kind}`, source: 'sar-drone', filter: ['==', ['get', 'kind'], kind], type, ...more }, below);
        layer('outline', 'line', { paint: { 'line-color': '#ffffff', 'line-width': 2.5 } });
        layer('ray', 'line', { paint: { 'line-color': '#ffffff', 'line-width': 1.5, 'line-dasharray': [3, 3] } });
        layer('centre', 'circle', { paint: { 'circle-radius': 4, 'circle-color': '#f44336', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.5 } });
        layer('sensor', 'symbol', { layout: { 'icon-image': 'sar-drone-badge', 'icon-allow-overlap': true, 'icon-ignore-placement': true } });
    }, [store, LINZ_AERIAL, ICON, centre, corners, sensor]);
}
export const removeDrone = (page) => page.evaluate(([s]) => {
    const { map } = eval(s);
    for (const id of ['picture', 'outline', 'ray', 'centre', 'sensor']) if (map.getLayer(`sar-drone-${id}`)) map.removeLayer(`sar-drone-${id}`);
    for (const id of ['sar-drone', 'sar-drone-picture']) if (map.getSource(id)) map.removeSource(id);
}, [store]);
