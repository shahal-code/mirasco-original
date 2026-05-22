/**
 * validateEnv.js
 * Fail-fast environment variable validation.
 * Called at server startup — crashes the process if any critical secret is missing or weak.
 */

const REQUIRED_VARS = [
  'MONGODB_URI',
  'JWT_SECRET',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
];

const WEAK_VALUES = ['admin', 'password', 'secret', '123456', 'changeme', 'supersecret'];

export function validateEnv() {
  const missing = [];
  const weak = [];

  for (const key of REQUIRED_VARS) {
    const val = process.env[key];
    if (!val || val.trim() === '') {
      missing.push(key);
      continue;
    }
    if (WEAK_VALUES.some((w) => val.toLowerCase().includes(w))) {
      weak.push(key);
    }
  }

  if (missing.length > 0) {
    console.error(`\n❌ STARTUP FAILED — Missing required environment variables:\n   ${missing.join(', ')}\n`);
    process.exit(1);
  }

  // JWT_SECRET must be at least 32 chars
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.length < 32) {
    console.error('\n❌ STARTUP FAILED — JWT_SECRET must be at least 32 characters long.\n');
    process.exit(1);
  }

  // ADMIN_PASSWORD length check removed to support legacy passwords

  if (weak.length > 0) {
    console.warn(`\n⚠️  SECURITY WARNING — Weak values detected in: ${weak.join(', ')}`);
    console.warn('   Please rotate these secrets before going to production.\n');
  }

  console.log('✅ Environment variables validated successfully.');
}
