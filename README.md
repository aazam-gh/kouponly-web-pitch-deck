# Kouponly investor site

A responsive investor overview for Kouponly, built with React, TypeScript, and Vite.

## Local development

Requirements:

- Node.js 22 or newer
- npm 11 or newer

```bash
npm ci
npm run dev
```

`npm run dev` serves the visual site. To test the waitlist API locally after creating
a D1 database, build the site and run:

```bash
npm run build
npx wrangler pages dev dist --d1 WAITLIST_DB=<D1_DATABASE_ID>
```

The complete local quality gate is:

```bash
npm run check
npm run test:e2e
```

## Production

Build the static site with:

```bash
npm run build
```

The production project is `kouponly-in` in the Cloudflare account
`info@kouponly.in` (`564a3bcc2893813f1333549a6d2516f1`). Deploy with the
`kouponly` Wrangler auth profile:

```bash
CLOUDFLARE_ACCOUNT_ID=564a3bcc2893813f1333549a6d2516f1 npx wrangler pages deploy dist --project-name kouponly-in --profile kouponly
```

This project uses direct uploads; deployments are manual. The old
`kouponly-web-pitch-deck` project redirects to the new site and has automatic
Git deployments disabled. Security and caching policies are defined in
`public/_headers`.

## QR download link

Use `https://kouponly.in/download` as the permanent QR destination. The Pages
Function can redirect recognized iPhones/iPads to the App Store and Android
devices to Google Play when those URLs are configured. The Android APK takes
precedence over the Google Play redirect. The download page shows the APK button
when the APK URL is configured and a waitlist prompt when it is unavailable.

For direct Android downloads, attach the Play-signed universal APK as
`Kouponly.apk` to an `android-v<version>-<build>` release in `aazam-gh/Kouponlyappv3`.
Set `vars.ANDROID_APK_URL` to the public release asset URL.

For launch:

1. Verify each public listing belongs to Kouponly and is installable in the target
   countries, using a regular store account outside internal testing/TestFlight.
2. Set `vars.APP_STORE_URL` to the canonical HTTPS `apps.apple.com/.../app/.../id...`
   URL and `vars.GOOGLE_PLAY_URL` to
   `https://play.google.com/store/apps/details?id=com.kouponly.app`. Leave any
   unreleased platform empty. Tracking parameters and arbitrary destinations are
   intentionally rejected. Keep URLs in this config, since deployments use it as
   the source of truth.
3. Build and deploy to the existing `kouponly-in` Pages project. Use its production
   branch (`master`) for a production deployment.
4. Scan the QR with real iPhone and Android cameras and an in-app browser; also
   check desktop and `/download/`. Test from the actual printed QR before a batch
   print. The QR URL stays unchanged when store links change.

`npm run dev` runs Vite only and does **not** exercise Pages Functions. Test this
endpoint with `npm run build` followed by `npx wrangler pages dev dist`.
Opening an installed app or restoring referral
data after installation requires a separate app-linking feature.

## Waitlist backend

The `/waitlist` page uses Cloudflare Pages Functions and a D1 database. Dedicated
Pages Functions also serve the `/waitlist` and `/admin` app shells to keep direct
links on the current deployment:

- `GET /api/waitlist/count` returns the exact number of unique entries.
- `POST /api/waitlist/signup` accepts `name`, `email`, `phone`, and `instagramHandle` and returns a
  duplicate error if either normalized email or international phone number already exists.
- `GET /api/admin/entries` returns entries only after an administrator has signed in.
- `/admin` is the password-protected dashboard for reviewing every waitlist entry.

Before the first production deployment:

1. Create a D1 database, for example `kouponly-waitlist`.
2. Apply every migration in `migrations/` to that database.
3. In Cloudflare Pages, open `kouponly-in` > Settings > Bindings and add
   the D1 database as `WAITLIST_DB` in both Preview and Production.
4. Add these Pages **secrets** in both Preview and Production:
   - `ADMIN_EMAIL`: the one administrator email address.
   - `ADMIN_PASSWORD`: a long, unique password.
   - `ADMIN_SESSION_SECRET`: a random 32+ character signing secret.
   - `TURNSTILE_SECRET_KEY`: the secret for the widget whose public site key is in `src/App.tsx`.
5. Redeploy the site. Pages detects the root `functions/` directory automatically.

The dashboard uses an HttpOnly, same-site session cookie that expires after 24 hours.
Its data endpoint requires that session for every request; the browser never receives
the D1 binding or administrator secrets.

Use a separate preview database so test entries do not affect the live counter.
Allow the site's hostnames in the configured Turnstile widget; signup requires
server-side Turnstile verification.

## Typography

The production build self-hosts Geist Sans and DM Mono through Fontsource, so
rendering never depends on a third-party font request.

To use a licensed Neue Montreal webfont later:

1. Add the licensed WOFF2 files under `src/fonts/`.
2. Declare their weights with `@font-face` in `src/styles.css`.
3. Change the first family in the root font stack to `Neue Montreal`.
4. Keep Geist Sans as the fallback.

Do not commit font files unless the license explicitly allows web distribution.
