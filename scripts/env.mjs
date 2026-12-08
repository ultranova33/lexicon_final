// Loads .env.local for command line scripts without printing anything from it.
import fs from 'node:fs';

if (fs.existsSync('.env.local')) process.loadEnvFile('.env.local');
