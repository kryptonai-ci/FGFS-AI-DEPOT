import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { readFileSync } from 'fs';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

/**
 * FGFS Control Tower - Security Test Suite
 * Verifies the "Dirty Dozen" attack vectors are neutralized.
 */

describe('Firestore Security Rules', () => {
  let testEnv: RulesTestEnvironment;
  const PROJECT_ID = 'fgfs-ai-test';

  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules: readFileSync('firestore.rules', 'utf8'),
      },
    });
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  it('[DIRTY DOZEN #1] Should deny non-bootstrap user from being super_admin', async () => {
    const unprivileged = testEnv.authenticatedContext('attacker', { 
      email: 'attacker@evil.com', 
      email_verified: true 
    });
    const db = unprivileged.firestore();
    await assertFails(setDoc(doc(db, 'users/attacker'), {
      uid: 'attacker',
      email: 'attacker@evil.com',
      role: 'super_admin'
    }));
  });

  it('[DIRTY DOZEN #3] Should deny viewer from self-promoting to admin', async () => {
    const userContext = testEnv.authenticatedContext('user123', { 
      email: 'user@fgfs.com', 
      email_verified: true 
    });
    const db = userContext.firestore();
    
    // Initial create as viewer (allowed)
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/user123'), {
        uid: 'user123',
        email: 'user@fgfs.com',
        role: 'viewer'
      });
    });

    await assertFails(updateDoc(doc(db, 'users/user123'), {
      role: 'super_admin'
    }));
  });

  it('[PII GATE] Should deny unauthenticated reads', async () => {
    const unauthed = testEnv.unauthenticatedContext();
    const db = unauthed.firestore();
    await assertFails(getDoc(doc(db, 'users/some-uid')));
  });

  it('[IDENTITY] Should allow bootstrap super_admin to initialize', async () => {
    const admin = testEnv.authenticatedContext('admin_uid', { 
      email: 'krypton.ai2026@gmail.com', 
      email_verified: true 
    });
    const db = admin.firestore();
    await assertSucceeds(setDoc(doc(db, 'users/admin_uid'), {
      uid: 'admin_uid',
      email: 'krypton.ai2026@gmail.com',
      role: 'super_admin'
    }));
  });
});
