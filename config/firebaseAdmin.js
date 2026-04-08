const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

function resolveServiceAccountPath() {
  const envPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './serviceAccountKey.json';
  return path.resolve(process.cwd(), envPath);
}

function initFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const serviceAccountPath = resolveServiceAccountPath();

  if (!fs.existsSync(serviceAccountPath)) {
    throw new Error(
      `Firebase service account file not found: ${serviceAccountPath}. Set FIREBASE_SERVICE_ACCOUNT_PATH in .env`
    );
  }

  const serviceAccount = require(serviceAccountPath);

  return admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

initFirebaseAdmin();

const auth = admin.auth();
const db = admin.firestore();

module.exports = { admin, auth, db };

