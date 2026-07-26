// ============================================================
// BLACKPINK HUB — auth.js
// Real Firebase Authentication + Firestore favourites.
// Loaded on every page, right after firebase-config.js.
// ============================================================

// ---------- Sign up ----------
async function bpSignUp(name, email, password) {
  const cred = await auth.createUserWithEmailAndPassword(email, password);
  if (name) {
    await cred.user.updateProfile({ displayName: name });
  }
  // Create a starter profile doc in Firestore
  await db.collection('users').doc(cred.user.uid).set({
    name: name || '',
    email: email,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
  return cred.user;
}

// ---------- Sign in ----------
async function bpSignIn(email, password) {
  const cred = await auth.signInWithEmailAndPassword(email, password);
  return cred.user;
}

// ---------- Google sign in ----------
async function bpGoogleSignIn() {
  const provider = new firebase.auth.GoogleAuthProvider();
  const cred = await auth.signInWithPopup(provider);
  await db.collection('users').doc(cred.user.uid).set({
    name: cred.user.displayName || '',
    email: cred.user.email || '',
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
  return cred.user;
}

// ---------- Sign out ----------
function bpSignOut() {
  return auth.signOut();
}

// ---------- Friendly error messages ----------
function bpAuthErrorMessage(err) {
  const map = {
    'auth/invalid-email': 'That email address doesn\'t look right.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with that email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/email-already-in-use': 'An account already exists with that email.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/invalid-credential': 'Incorrect email or password.'
  };
  return map[err.code] || err.message || 'Something went wrong. Please try again.';
}

// ============================================================
// Nav UI sync — swap "Sign In" for the user's name + Sign Out
// on every page once we know the auth state.
// ============================================================
function bpUpdateNavForUser(user) {
  const signInLinks = document.querySelectorAll('.nav-signin, .signin-mobile-link a');

  if (user) {
    const label = user.displayName || user.email.split('@')[0];

    document.querySelectorAll('.nav-signin').forEach(el => {
      el.textContent = label;
      el.setAttribute('href', '#');
      el.onclick = (e) => { e.preventDefault(); bpSignOutFlow(); };
      el.title = 'Click to sign out';
    });
    document.querySelectorAll('.signin-mobile-link a').forEach(el => {
      el.textContent = `${label} · Sign Out`;
      el.setAttribute('href', '#');
      el.onclick = (e) => { e.preventDefault(); bpSignOutFlow(); };
    });
  } else {
    document.querySelectorAll('.nav-signin').forEach(el => {
      el.textContent = 'Sign In';
      el.setAttribute('href', 'signin.html');
      el.onclick = null;
      el.title = '';
    });
    document.querySelectorAll('.signin-mobile-link a').forEach(el => {
      el.textContent = 'Sign In';
      el.setAttribute('href', 'signin.html');
      el.onclick = null;
    });
  }

  document.dispatchEvent(new CustomEvent('bp-auth-changed', { detail: { user } }));
}

async function bpSignOutFlow() {
  await bpSignOut();
  // Send them home after signing out
  if (location.pathname.endsWith('signin.html')) return;
  location.reload();
}

// Keep nav in sync on every page load
auth.onAuthStateChanged((user) => {
  bpUpdateNavForUser(user);
  window.bpCurrentUser = user || null;
});

// ============================================================
// Favourites (gallery items / members) — stored in Firestore
// under users/{uid}/favourites/{itemId}
// ============================================================
async function bpToggleFavourite(itemId, meta) {
  const user = auth.currentUser;
  if (!user) {
    location.href = 'signin.html';
    return null;
  }
  const ref = db.collection('users').doc(user.uid).collection('favourites').doc(itemId);
  const snap = await ref.get();
  if (snap.exists) {
    await ref.delete();
    return false; // now un-favourited
  } else {
    await ref.set({ ...meta, savedAt: firebase.firestore.FieldValue.serverTimestamp() });
    return true; // now favourited
  }
}

async function bpIsFavourite(itemId) {
  const user = auth.currentUser;
  if (!user) return false;
  const snap = await db.collection('users').doc(user.uid).collection('favourites').doc(itemId).get();
  return snap.exists;
}

async function bpGetAllFavourites() {
  const user = auth.currentUser;
  if (!user) return [];
  const snap = await db.collection('users').doc(user.uid).collection('favourites').orderBy('savedAt', 'desc').get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
