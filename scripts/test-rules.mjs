// Tests firestore.rules against the local emulator.
// Run: npx firebase-tools emulators:exec --only firestore --project demo-navirax "node scripts/test-rules.mjs"
import { initializeApp } from 'firebase/app';
import {
  getFirestore, connectFirestoreEmulator, collection, addDoc, getDocs, doc, setDoc, updateDoc, serverTimestamp
} from 'firebase/firestore';

const app = initializeApp({ apiKey: 'demo', projectId: 'demo-navirax', appId: 'demo' });
const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 8080);

const valid = () => ({
  name: 'Test User', email: 'test@company.com', company: 'Test Co', phone: '+91 98765 43210',
  service: 'ai-agentic-ai', serviceLabel: 'Artificial Intelligence & Agentic AI',
  message: 'We would like to automate our document processing.', consent: true, status: 'new',
  source: 'website-contact-form', landingPage: '/', referrer: '', utmSource: '', utmMedium: '', utmCampaign: '',
  userAgent: 'test', createdAt: serverTimestamp()
});

let pass = 0, fail = 0;
async function expect(label, shouldSucceed, fn) {
  let ok;
  try { await fn(); ok = true; } catch (e) { ok = false; if (e.code !== 'permission-denied') console.log('   unexpected:', e.code); }
  const good = ok === shouldSucceed;
  good ? pass++ : fail++;
  console.log(`${good ? 'PASS' : 'FAIL'}  ${label}  (${ok ? 'allowed' : 'denied'})`);
}
const leads = collection(db, 'leads');

await expect('valid lead is saved', true, () => addDoc(leads, valid()));
await expect('lead without optional fields is saved', true, () => addDoc(leads, {
  name: 'Min', email: 'a@b.co', company: 'Co', service: 'other', message: 'x'.repeat(20), consent: true, createdAt: serverTimestamp()
}));
await expect('platform demo lead is saved', true, () => addDoc(leads, { ...valid(), service: 'navirax-flow' }));
await expect('no consent is rejected', false, () => addDoc(leads, { ...valid(), consent: false }));
await expect('bad email is rejected', false, () => addDoc(leads, { ...valid(), email: 'not-an-email' }));
await expect('short message is rejected', false, () => addDoc(leads, { ...valid(), message: 'hi' }));
await expect('unknown service is rejected', false, () => addDoc(leads, { ...valid(), service: 'hacking' }));
await expect('extra field is rejected', false, () => addDoc(leads, { ...valid(), admin: true }));
await expect('status other than new is rejected', false, () => addDoc(leads, { ...valid(), status: 'won' }));
await expect('fake timestamp is rejected', false, () => addDoc(leads, { ...valid(), createdAt: new Date(2000, 1, 1) }));
await expect('reading leads is blocked', false, () => getDocs(leads));
await expect('updating a lead is blocked', false, async () => {
  const r = await addDoc(leads, valid());
  await updateDoc(r, { status: 'new', name: 'Changed' });
});
await expect('writing other collections is blocked', false, () => setDoc(doc(db, 'users', 'x'), { a: 1 }));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
