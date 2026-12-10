# Dhamu Interiors — V3
A rebuilt, factory-direct interior marketing website in **Next.js App Router / React JSX / JavaScript / Tailwind CSS / Lucide / MongoDB**. The former TS/TSX source is converted to JS/JSX. All V2 public routes, booking features and owner/staff administration are retained; no blog.

## Start locally
Requires Node.js 22+ and npm. `next`, `react`, and Tailwind use the npm `latest` tag, so `npm install` resolves the current stable versions and creates a lockfile. The environment could not reach npm to run `create-next-app` or the production build; the project uses the equivalent manual JS App Router configuration.

```sh
npm install
npm run dev
```
Open http://localhost:3000. The public demo loads its default content and the bundled hero MP4 without a database. MongoDB is necessary for lead submissions, login, and publishing content.

## Configure MongoDB and private admin
1. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `MONGODB_DB`, and `SITE_URL` (the exact public origin in production). Generate a random admin path key with `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`.
2. Set distinct strong `ADMIN_OWNER_PASSWORD` and `ADMIN_STAFF_PASSWORD` (at least 12 characters; prefer 20+).
3. Run `node --env-file=.env.local scripts/setup-db.mjs` to create database indexes. Restart dev server.
4. Open `http://localhost:3000/studio-access/<ADMIN_PATH_KEY>`; choose Owner or Booking staff, and enter the password. Never share the key/password with site visitors.

Owner can edit content, media, BHK packages (name, image, price, price note, inclusions, disclaimer), services, gallery, areas, FAQs, and business data. Booking staff sees requests and can change status and internal notes. Owner has the same booking permissions. Fixed marketing UI labels and questionnaire prompts are in the JSX source. The dashboard lists the most recent 500 leads and their property, rooms, style, budget, property stage, timeline, contact and consented submission details. Session cookies are HTTP-only, and the private route has noindex/noarchive and is not included in the public sitemap. The secret route is not a substitute for authentication; use HTTPS, strong credentials, and production security monitoring.

If upgrading an existing V2 database, the application migrates the untouched Essential/Signature/Bespoke defaults to the BHK demo packages when reading old content. Other saved edits are retained. Review the published content before launch. Back up the database before upgrading. Content changes save to the same `site` collection; lead records are backward-compatible.

## Before client presentation / production
- **Hero film**: an actual local H.264 MP4 is included, an original 3D interior concept walkthrough, not a recorded project delivery. No external network is required for the video. Replace it with client-approved delivery footage at `public/media/hero.mp4` or enter an HTTPS video URL in Owner > Website content > Hero; update its poster and label. Video autoplays muted, loops, has a playback control, pauses in hidden tabs, and respects reduced-motion preferences. Stock-footage references are in `public/media/README.md`.
- **1/2/3 BHK price cards**: ₹2.49 L / ₹3.99 L / ₹5.49 L are illustrative design-review values, not quotes or client-approved commercial rates. Replace them and their proposed scope before launch. Change the visible price note and disclaimer in the CMS to the approved terms, including GST/exclusions where applicable.
- **Photos**: remote Unsplash images are illustrative inspiration, and local concept images provide fallbacks. Replace with client-approved media and do not present these as completed client work.
- **Quiz**: eight conversational steps collect property type, room selection, style, budget, property stage and timeline, location, name, optional requirements, phone, optional email and explicit consent. Personal data is submitted only after the final Send my design brief action. Package selection prefills the corresponding BHK and leads to the room-selection step. No persistent browser storage of lead data.
- Verify the business address/number/hours and actual service areas with the owner; the V2 data is retained. Confirm that the WhatsApp number is active.
- Use MongoDB Atlas or another secured MongoDB deployment. Set a trusted reverse proxy to control incoming client IP headers, protect the admin with additional rate limiting and HTTPS, and review lead privacy/retention. Do not expose secrets in NEXT_PUBLIC variables.
- Gallery photos and video sources accept public HTTPS or local asset paths. Future Drive integration: use Drive API only to select approved original files; process copies into responsive WebP/AVIF and H.264, serve from R2/S3/CDN, save public URLs in MongoDB. Drive integration itself is not implemented.

## Test and deploy
```sh
npm test
npm run lint
npm run build
npm start
```
Completed here: syntax parsing for JS/JSX, CSS parsing, pure questionnaire logic tests, local video encoding validation and static Chromium layout/MP4 playback checks using a simplified render harness. A genuine Next.js runtime/build, React interactions and live MongoDB were not available for testing here due to npm network restrictions. Run the above commands and test a submission, owner login, content publishing and staff access before deployment.

Key files: `app/(site)/page.jsx` (home), `components/header.jsx`, `components/hero.jsx`, `components/factory.jsx`, `components/packages.jsx`, `components/enquiry.jsx`, `lib/quiz.js` (quiz rules), `lib/content.js` (CMS schema), `lib/packages.js` (default price cards), `app/globals.css` (design and motion), `app/studio-access/[key]/page.jsx` (private studio), `app/api/bookings/route.js` (lead storage).
