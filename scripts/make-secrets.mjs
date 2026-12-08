// Adds any missing app secrets to .env.local. Prints names only, never values.
import './env.mjs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import webpush from 'web-push';

const add = [];
const random = () => crypto.randomBytes(32).toString('hex');
if (!process.env.CRON_SECRET) add.push(['CRON_SECRET', random()]);
if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
  const keys = webpush.generateVAPIDKeys();
  add.push(['VAPID_PUBLIC_KEY', keys.publicKey], ['VAPID_PRIVATE_KEY', keys.privateKey]);
}
if (!process.env.APP_URL) add.push(['APP_URL', 'http://localhost:3000']);
if (add.length) fs.appendFileSync('.env.local', '\n' + add.map(([k, v]) => `${k}=${v}`).join('\n') + '\n');
console.log(add.length ? 'added: ' + add.map(([k]) => k).join(', ') : 'nothing to add');
