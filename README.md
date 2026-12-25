# HI-TECH CAR WASHING CENTER — PWA starter

A responsive, installable Progressive Web App starter for the car wash center in Jagatpura, Punjab.

## Included
- Blue/white responsive customer-facing interface
- Service list (quotes requested on WhatsApp; no invented prices)
- Booking request form that opens WhatsApp with a pre-filled message
- Location link and phone link
- PWA manifest, app icons, and service worker for basic offline caching
- Demo loyalty stamps saved in the current browser only
- Export of local demo stamp data

## Important limitations
This is a static PWA starter, not a complete production booking platform. Booking details are passed to WhatsApp only after the customer taps Send. They are not stored in a central database and will not appear on an owner's admin dashboard. Demo loyalty stamps are stored only on the device/browser where they are added and are not secure or centrally verifiable. There is no staff login, payment processing, central customer list, or real QR validation. Do not enter sensitive customer information into a public repository.

For production use, add a secure backend (for example, Supabase) with authenticated staff accounts, row-level security, server-side validation, backups, and a privacy notice before collecting customer data.

## Test locally
You need a local web server (PWA service workers do not work reliably when opening the HTML file directly):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a **public** repository named `hi-tech-car-wash-pwa`.
3. Upload all files and folders from this project to the repository root (keep `index.html` at the root).
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Open the URL shown in Settings → Pages. It will look like `https://YOUR-USERNAME.github.io/hi-tech-car-wash-pwa/`.

GitHub Pages sites are public. Do not upload customer records, passwords, API secrets, or private business data to the repository.

## Install on iPhone / iPad
1. Open the published HTTPS URL in Safari.
2. Tap Share (square with up arrow).
3. Choose **Add to Home Screen**.
4. Confirm the name and tap **Add**.

## Install on Android
1. Open the published HTTPS URL in Chrome.
2. Open the browser menu (⋮).
3. Tap **Install app** or **Add to Home screen** and confirm.

## Change business details
- Update the WhatsApp number in `app.js` (`WHATSAPP`) and phone links in `index.html`.
- Update the address and hours in `index.html`.
- Update service names in `app.js` and the booking form in `index.html`.
- Do not add service prices until the owner confirms them.
