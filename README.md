# Aquafinal website

Landing page and privacy policy for the Aquafinal mobile game (Create React App).

- `/` landing page
- `/privacy` privacy policy (`/privacy-policy` works too). Use this URL in Google Play Console and AdMob.

## Before publishing

Edit [`src/config.js`](src/config.js):

- `developerName`: your legal or studio name, as it appears on the store listing
- `contactEmail`: a monitored inbox for privacy requests
- `appStoreUrl`: set this once the iOS version ships; until then the button reads "Coming soon"
- `privacyLastUpdated`: change it whenever you edit the policy

The policy text is in [`src/pages/Privacy.js`](src/pages/Privacy.js). Review it against the
final app, especially the **Children** section and the data retention setting in Google Analytics.

## Scripts

```
npm start        # dev server on http://localhost:3000
npm test         # tests
npm run build    # production build in /build
```

## Hosting

The site uses clean URLs (`/privacy`), so the host must serve `index.html` for unknown paths:

- **Netlify**: handled by `public/_redirects`.
- **Firebase Hosting**: add `"rewrites": [{ "source": "**", "destination": "/index.html" }]`.
- **Vercel**: add a `vercel.json` rewrite of `/(.*)` to `/index.html`.

## Images

Screenshots in `public/img/screens` are resized WebP copies of the gitignored `screenshots/` folder.
Character sprites in `public/img/drippy` were cut from `screenshots/hero_sheet.png`.
