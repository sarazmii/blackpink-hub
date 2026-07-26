# Setting up real Sign In / Sign Up (Firebase)

Your site now has **real authentication** wired in (email/password + Google),
plus a "Save to Favourites" feature (Firestore) on gallery items and member
pages. To make it work you just need your own free Firebase project — takes
about 5 minutes.

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com
2. Click **Add project** → give it a name (e.g. "blackpink-hub") → finish setup
   (Google Analytics is optional, you can skip it).

## 2. Register a Web App
1. On the project overview page, click the **`</>`** (Web) icon.
2. Give it a nickname, click **Register app**.
3. Firebase shows you a `firebaseConfig` object. Copy it.

## 3. Paste your config
Open **`firebase-config.js`** in this folder and replace the placeholder
values with the ones Firebase gave you:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

## 4. Turn on sign-in methods
In the Firebase console: **Build → Authentication → Get started → Sign-in method**
- Enable **Email/Password**
- Enable **Google** (pick a support email when prompted)

*(Apple Sign-In needs a paid Apple Developer account to configure, so the
Apple button on the sign-in page currently shows a friendly "not connected
yet" message instead of pretending to work.)*

## 5. Turn on Firestore (for Favourites)
**Build → Firestore Database → Create database** → start in production mode
→ pick a region close to your users.

Then, under **Rules**, replace the default rules with this so users can only
read/write their own data:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /favourites/{favId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 6. Deploy the site
Any static host works — the whole site is just HTML/CSS/JS:
- **Netlify**: drag-and-drop this folder at https://app.netlify.com/drop
- **Vercel**: `vercel deploy` from this folder (via their CLI)
- **Firebase Hosting** (nice since you already have a Firebase project):
  ```
  npm install -g firebase-tools
  firebase login
  firebase init hosting   # point it at this folder
  firebase deploy
  ```

## What's already wired up for you
- `signin.html` — real create-account / sign-in forms, Google sign-in, error messages
- Every page's nav — "Sign In" automatically swaps to the user's name once
  logged in, and clicking it signs them out
- `gallery.html` — heart icon on every photo + inside the lightbox, saves to
  Firestore under that user's account
- `members.html` — "Add to Favourites" button on each member profile
- All favourites are private per-account and sync across devices once you're
  signed in on Firebase (not just stored in the browser)

## Not included (let me know if you want these next)
- A "My Favourites" page that lists everything a user has saved
- Password reset / forgot-password flow
- Email verification on sign-up
- Apple Sign-In (needs your own Apple Developer credentials)
