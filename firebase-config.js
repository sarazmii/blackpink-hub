// ============================================================
// BLACKPINK HUB — Firebase configuration
// ============================================================
// 1. Go to https://console.firebase.google.com
// 2. Create a new project (free "Spark" plan is enough)
// 3. In the project, click "Add app" -> Web (</>) and register the app
// 4. Firebase will show you a config object exactly like the one below —
//    copy YOUR values in here.
// 5. In the Firebase console, go to Build > Authentication > Sign-in method
//    and enable "Email/Password" and "Google".
// 6. Go to Build > Firestore Database > Create database (start in
//    "production mode" is fine) — this is where favourites get saved.
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyDGHDkEcpYLVji3YYXmUGiLP4Mivf8NIw0",
  authDomain: "blackpink-hub-9b1a9.firebaseapp.com",
  projectId: "blackpink-hub-9b1a9",
  storageBucket: "blackpink-hub-9b1a9.firebasestorage.app",
  messagingSenderId: "813816296315",
  appId: "1:813816296315:web:72f4b395a34966beab03de",
  measurementId: "G-NT05MRK582"
};

// Initialise Firebase (compat SDK — loaded via <script> tags in each HTML file)
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
