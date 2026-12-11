# Campus Workspace

A React single page application where university students sign in with their **institutional email (`@ac.bd`)** and keep private notes in the cloud.

Built for **CSE-2340 Software Development I, Mini Project 5–6** (MP5: React SPA, MP6: Firebase Authentication and Firestore). It extends the earlier *Secure Login Portal and Notes* practical work.

- **Live site:** `https://<your-project-id>.web.app` *(replace after deploying)*
- **GitHub:** `https://github.com/<your-username>/campus-workspace` *(replace)*

## Features

**MP5: React SPA**
- Vite + React, client-side routing with React Router
- Routes: `/`, `/login`, `/register`, `/dashboard`, `/notes` and a `*` not-found page
- Shared layout (navbar + footer) and reusable components: `Navbar`, `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, `ProtectedRoute`
- Props pass data and event handlers (e.g. `NoteItem` receives `note`, `onUpdate`, `onDelete`); React state drives forms, dialogs, search and the mobile menu
- shadcn/ui components: **Button, Card, Input, Textarea, Label, Alert, Dialog**
- Active page highlighted in the navigation; responsive layout with a mobile menu
- **Bangla / English** language switch (all interface text and messages), saved in `localStorage` (only the language choice is stored, never passwords or tokens)
- Violet–teal colour theme with light CSS animations (page fade-in, card entrance, hover lift, floating shapes); animations are turned off for users who prefer reduced motion

**MP6: Firebase**
- Email/password registration and login with the Firebase Web SDK
- Only emails ending in `ac.bd` (including subdomains like `student@iiuc.ac.bd`) can register or sign in
- A verification email is sent on registration; unverified users cannot enter the workspace (with a "resend" option)
- Auth state is tracked with `onAuthStateChanged`, so a refresh keeps a valid user signed in
- `/dashboard` and `/notes` are protected; other users are redirected to `/login`
- Sign out from the navbar; private pages are blocked afterwards
- One Firestore collection, `notes`, with `title`, `content`, `userId`, `createdAt`
- Create, list (live updates), edit and delete notes; users only see their own notes
- Firestore Security Rules check sign-in, verified email, `ac.bd` domain and ownership
- Firebase config comes from environment variables (`.env`, not committed)

## Project structure

```
src/
  components/        Navbar, Layout, PageHeading, SummaryCard, NoteForm, NoteItem, ProtectedRoute,
                     AuthShell, LanguageToggle, Logo
  components/ui/     shadcn/ui components (button, card, input, textarea, label, alert, dialog)
  context/           AuthContext (current user + sign out)
  i18n/              translations.js (en + bn text) and LanguageContext (language switch)
  hooks/             useNotes (live list of the user's notes)
  services/          notesService (all Firestore calls)
  lib/               firebase.js, validation.js, format.js, utils.js
  pages/             Home, Login, Register, Dashboard, Notes, NotFound
firestore.rules      Firestore Security Rules
firebase.json        Firebase Hosting (SPA rewrite) + rules config
.env.example         Sample environment variables
```

## Installation

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/<your-username>/campus-workspace.git
cd campus-workspace
npm install
cp .env.example .env     # then fill in your Firebase values
npm run dev              # http://localhost:5173
```

## Environment variables

Copy `.env.example` to `.env` and fill in the values from **Firebase Console → Project settings → Your apps → Web app**.

| Variable | Example |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `AIza...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `my-project.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `my-project` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `my-project.firebasestorage.app` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `1234567890` |
| `VITE_FIREBASE_APP_ID` | `1:1234567890:web:abc123` |
| `VITE_USE_EMULATORS` | `false` (set `true` only to test with the local Firebase emulators) |

The real `.env` is listed in `.gitignore` and must not be committed or included in the ZIP.

## Firebase configuration

1. Go to <https://console.firebase.google.com> and create a project.
2. **Build → Authentication → Get started → Sign-in method:** enable **Email/Password**.
3. **Build → Firestore Database → Create database** (production mode).
4. **Project settings → Your apps → Add app → Web (`</>`)**, copy the config values into `.env`.
5. **Authentication → Settings → Authorized domains:** make sure your hosting domain is listed (Firebase Hosting domains are added automatically; add your Vercel/Netlify domain if you use one).

## Firestore Security Rules

The rules are in [`firestore.rules`](firestore.rules). In short:

- the user must be signed in, have `email_verified == true`, and an email matching `*@...ac.bd`
- a note can be read, updated or deleted only if `resource.data.userId == request.auth.uid`
- a new note must use the user's own UID and the server time for `createdAt`
- only the fields `title`, `content`, `userId`, `createdAt` are allowed; `userId` and `createdAt` cannot be changed on update
- every other path is closed

Publish them either by pasting the file into **Firestore → Rules → Publish**, or with the CLI:

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # choose your project
firebase deploy --only firestore:rules
```

## Deployment (Firebase Hosting)

```bash
npm run build
firebase deploy --only hosting
```

`firebase.json` rewrites every path to `index.html`, so refreshing `/dashboard` or `/notes` on the live site works.

*Alternative:* Vercel also works (a `vercel.json` with the same rewrite is included). Add the `VITE_FIREBASE_*` variables in the Vercel project settings before building.

## Testing checklist (on the live site)

- [ ] Register with a non-`ac.bd` email → blocked with a message
- [ ] Register with an `ac.bd` email → verification email arrives
- [ ] Log in before verifying → blocked, "resend" works
- [ ] Log in after verifying → dashboard opens
- [ ] Refresh `/dashboard` and `/notes` → still signed in
- [ ] Add, edit, delete a note → changes appear immediately and persist after refresh
- [ ] Sign out → visiting `/notes` redirects to `/login`
- [ ] Unknown URL → 404 page
- [ ] Check layout on a phone
- [ ] Switch to বাংলা and back; the choice stays after refresh

## Local testing with the Firebase Emulator Suite (optional)

```bash
firebase emulators:start --only auth,firestore --project demo-campus
# in .env set VITE_USE_EMULATORS=true, then:
npm run dev
```

Verification links appear in the emulator log instead of a real inbox.

## Tech stack

React, Vite, React Router, Tailwind CSS, shadcn/ui (Radix UI), lucide-react icons, Firebase Authentication, Cloud Firestore, Firebase Hosting.
