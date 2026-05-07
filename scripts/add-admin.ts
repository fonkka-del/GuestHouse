import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { join } from 'path';

// This script is intended to be run via terminal:
// npx tsx scripts/add-admin.ts <email>

const email = process.argv[2];

if (!email) {
  console.error('Usage: npx tsx scripts/add-admin.ts <email>');
  process.exit(1);
}

const configPath = join(process.cwd(), 'firebase-applet-config.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));

admin.initializeApp({
  projectId: config.projectId,
});

async function addAdmin(email: string) {
  try {
    const user = await admin.auth().getUserByEmail(email);
    const db = admin.firestore();
    
    await db.collection('users').doc(user.uid).set({
      uid: user.uid,
      email: user.email,
      role: 'admin'
    }, { merge: true });
    
    console.log(`Successfully promoted ${email} to admin.`);
  } catch (error) {
    console.error('Error promoting user:', error);
    process.exit(1);
  }
}

addAdmin(email);
