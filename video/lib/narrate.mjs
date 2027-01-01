// Turns each sentence into speech with Amazon Polly (cached by content).
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const VOICE = 'Aria';
const ENGINE = process.env.POLLY_ENGINE || 'generative';
const REGION = process.env.POLLY_REGION || 'ap-southeast-2';
const PROFILE = process.env.AWS_PROFILE || 'tak-nz-demo';

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function synthesize(sentence, speak, dir) {
    let ssml = esc(sentence);
    // Longest first, so "docs.tak.nz" is not split by a shorter entry.
    const words = Object.keys(speak).sort((a, b) => b.length - a.length);
    if (words.length) {
        const re = new RegExp(words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
        // A string is read in place of the word; { ipa } gives the exact sounds.
        ssml = ssml.replace(re, (w) => (speak[w].ipa
            ? `<phoneme alphabet="ipa" ph="${speak[w].ipa}">${w}</phoneme>`
            : `<sub alias="${speak[w]}">${w}</sub>`));
    }
    ssml = `<speak>${ssml}</speak>`;
    const hash = crypto.createHash('sha1').update([VOICE, ENGINE, ssml].join('|')).digest('hex').slice(0, 12);
    const file = `${dir}/${hash}.mp3`;
    if (!fs.existsSync(file)) {
        execFileSync('aws', ['polly', 'synthesize-speech', '--profile', PROFILE, '--region', REGION,
            '--engine', ENGINE, '--voice-id', VOICE, '--output-format', 'mp3', '--sample-rate', '24000',
            '--text-type', 'ssml', '--text', ssml, file], { stdio: ['ignore', 'ignore', 'inherit'] });
    }
    const seconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());
    return { file, seconds };
}
