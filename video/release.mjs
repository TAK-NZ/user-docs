// Publishes built videos to the "training-videos" GitHub release, which the docs site is built from.
//
//   node video/release.mjs             every video listed in training-videos.yml
//   node video/release.mjs <id> [...]  only these, such as place-a-marker-desktop
//
// Needs the GitHub CLI, signed in with write access to this repository, and ffmpeg.
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

const HERE = new URL('.', import.meta.url).pathname;
const ROOT = `${HERE}..`;
const LIST = `${ROOT}/training-videos.yml`;
// The same folder the site build downloads into, so a local `mkdocs serve` shows them too.
const DIR = `${ROOT}/docs/assets/videos/training`;
const TAG = 'training-videos';

const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8' });
let list = fs.readFileSync(LIST, 'utf8');
const listed = [...list.matchAll(/file: ([a-z0-9-]+)/g)].map((m) => m[1]);
const names = process.argv.slice(2).length ? process.argv.slice(2) : listed;
for (const name of names) {
    if (!listed.includes(name)) throw new Error(`${name} is not in training-videos.yml. Add it there first.`);
    if (!fs.existsSync(`${HERE}out/all/${name}.mp4`)) throw new Error(`${name} is not built.`);
}

fs.mkdirSync(DIR, { recursive: true });
const files = [];
for (const name of names) {
    const video = `${DIR}/${name}.mp4`;
    const thumbnail = `${DIR}/${name}.jpg`;
    fs.copyFileSync(`${HERE}out/all/${name}.mp4`, video);
    const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=width,height', '-of', 'json', video]));
    const seconds = Number(probe.format.duration);
    const { width, height } = probe.streams.find((s) => s.width);
    // A frame from the middle shows what the video is about; the header carries its title.
    run('ffmpeg', ['-v', 'error', '-y', '-ss', String(seconds * 0.45), '-i', video, '-frames:v', '1', '-vf', `scale=${width > height ? 640 : 360}:-2`, '-q:v', '4', thumbnail]);
    const length = `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
    list = list.replace(new RegExp(`(file: ${name}, length: )"[^"]*"`), `$1"${length}"`);
    files.push(video, thumbnail);
}
fs.writeFileSync(LIST, list);

if (spawnSync('gh', ['release', 'view', TAG], { cwd: ROOT }).status !== 0) {
    run('gh', ['release', 'create', TAG, '--latest=false', '--title', 'Training videos',
        '--notes', 'Video and thumbnail files for https://docs.tak.nz/training-videos/. The docs build downloads them; see video/README.md.']);
}
run('gh', ['release', 'upload', TAG, ...files, '--clobber']);
console.log(`Uploaded ${names.length} video(s) to the ${TAG} release.`);
console.log('The site picks them up at its next deploy. To deploy now: gh workflow run deploy.yml');
