# AI-Assisted Development Log

> **Draft.** Parts in *[brackets]* must be written in your own words before you submit. The course requires that you can explain every line you submit.

**Student:** *[your name, ID]*
**Course:** CSE-2340 Software Development I, MP5–MP6
**AI tool used:** Claude (Anthropic)

## 1. Task understanding

Extend the Secure Login Portal and Notes app into a "Campus Workspace": a React SPA with a landing page, login/register, a protected dashboard and a notes page (MP5), then connect it to Firebase so only verified `@ac.bd` users can sign in and each user can create, read, edit and delete only their own notes stored in a single Firestore collection called `notes` (MP6).

## 2. AI assistance used

- Asked the AI to summarise the assignment PDF and propose a simple folder structure.
- Used it to generate the first version of the pages, shared components and Firebase service code.
- Asked it to redesign the interface with a colour theme, light animations, better mobile layout and a Bangla/English switch.
- Asked it to write Firestore Security Rules for domain, verification and ownership checks, and to explain each condition.
- Used it to draft the README.
- *[Add anything else you asked, e.g. explaining `onAuthStateChanged` or fixing a specific bug.]*

## 3. Implementation decisions

- **Auth state in a React Context** (`AuthContext`) with a `loading` flag, so protected pages wait for Firebase before deciding to redirect. This fixes the "refresh signs me out" problem.
- **One check function** `canEnterWorkspace(user)` (signed in + verified + `ac.bd`) is reused by the navbar, protected route and login page, so the rule is defined once.
- **Register then sign out:** after creating the account and sending the verification email, the user is signed out so an unverified account never reaches the workspace.
- **All Firestore code in `notesService.js`** so pages don't talk to the database directly.
- **Sorting in the browser** instead of `orderBy` in the query, so no composite Firestore index is needed.
- **`createdAt` uses `serverTimestamp()`**, and the rules require `createdAt == request.time`, so the date can't be faked.
- **Dialog for edit and delete confirmation** to avoid accidental deletes.
- **Bangla/English switch** with a small custom context (`LanguageContext`) and one translations file, instead of adding an i18n library. Messages are stored as translation keys in state so they change language instantly.
- **Animations in plain CSS** (keyframes in `index.css`) rather than an animation library, to keep the bundle small; `prefers-reduced-motion` disables them.

## 4. Testing performed

- Firestore rules tested with the Firebase Emulator: unverified user denied, verified `ac.bd` owner allowed to create/read/update/delete, other users denied read/update/delete, verified Gmail user denied, fake domain `ac.bd.evil.com` denied, changing `userId` denied, extra fields denied.
- UI flow tested end to end with the emulators: register → blocked before verification → login after verification → add/edit/delete notes → refresh keeps session → sign out → `/notes` redirects to `/login`.
- *[Add your own tests on the deployed site, with dates.]*

## 5. One error investigated and fixed

*[Describe a real error you hit. Example if it happened to you:]* After deploying, refreshing `/dashboard` showed a 404 page from the host. Cause: the host looked for a real file at `/dashboard`. Fix: added a rewrite of all paths to `/index.html` in `firebase.json` (or `vercel.json`).

## 6. Personal reflection

*[In your own words: what you learned about React Router, protected routes, Firebase Auth and security rules; what was difficult; what you would improve.]*
