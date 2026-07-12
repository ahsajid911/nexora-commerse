#!/usr/bin/env node

const crypto = require('crypto');

const secrets = {
  JWT_ACCESS_SECRET: crypto.randomBytes(32).toString('hex'),
  JWT_REFRESH_SECRET: crypto.randomBytes(32).toString('hex'),
};

console.log('\nGenerated secrets for Railway deployment:\n');
console.log('Copy these to your Railway environment variables:\n');

for (const [key, value] of Object.entries(secrets)) {
  console.log(`${key}=${value}`);
}

console.log('\n---\n');
console.log('Keep these secrets safe! Do not commit them to git.');
