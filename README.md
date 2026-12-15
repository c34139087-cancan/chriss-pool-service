# Chris's Pool Service website

A one-page website that also installs to a phone's home screen like an app.
Plain HTML, CSS and JavaScript. No build step, and it hosts free on GitHub Pages.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | The page: all the words and sections |
| `css/styles.css` | The look: colors, fonts, layout, the moving water |
| `js/app.js` | The behavior: request form, Venmo button, tab bar |
| `manifest.webmanifest` | Tells phones the app's name, icon and colors |
| `sw.js` | Service worker: makes the site installable and usable offline |
| `img/` | Logo, water background and app icons |

## Try it on your computer

Open the folder in VS Code and run it with the Live Server extension
(right-click `index.html`, then "Open with Live Server").
While you work in Live Server the offline copy is switched off on purpose,
so every save shows up on refresh. The home-screen install only works once
the site is online.

## Still to fill in

Search the project for `TODO` to find every one of these.

1. **Formspree endpoint** in `js/app.js` (`formspreeEndpoint`)
2. **Venmo username** in `js/app.js` (`venmoUsername`)
3. **What Full Service includes** in `index.html`
4. **What Chemicals includes** in `index.html`
5. **Service area and license number** in the footer of `index.html`
6. **Yelp rating**: recheck the stars and review count before launch
7. **"Site by Candida Cook"** credit in the footer (ask Melissa first)

Until 1 and 2 are filled in, the form and the Venmo button show a
"not set up yet, call Chris" message instead of doing nothing.

## Connect the request form (Formspree)

1. Sign in at formspree.io and click **+ New Form**.
2. Set the email where requests should go: `Chrisspoolservice@gmail.com`.
   Formspree may send a confirmation to that address, so Chris or Melissa
   needs to click it.
3. Copy the endpoint URL (looks like `https://formspree.io/f/abcdefgh`).
4. Paste it between the quotes after `formspreeEndpoint:` in `js/app.js`.
5. Send a test request from the site and check that it arrives.

The form already has `name` attributes on every field and the `_gotcha`
spam trap. It sends in the background, so the customer stays on the page
and sees a thank-you message.

## Connect the Venmo button

Put Chris's Venmo username (no @) between the quotes after `venmoUsername:`
in `js/app.js`. The button then opens `https://venmo.com/u/USERNAME`.
Tap it on a phone to make sure it lands on his profile.

## Put it online (GitHub Pages)

1. Create a new **public** repository on GitHub, for example `chriss-pool-service`.
2. Push this folder's contents to it (the files should be at the top level
   of the repo, not inside another folder).
3. In the repo: **Settings > Pages > Build and deployment**. Source:
   "Deploy from a branch". Branch: `main`, folder `/ (root)`. Save.
4. After a minute or two the site is live at
   `https://YOUR-USERNAME.github.io/chriss-pool-service/`.

## Add the custom domain (after Chris approves the name)

1. Buy the domain (Porkbun), with auto-renew on.
2. In the repo: **Settings > Pages > Custom domain**. Type the domain and save.
   GitHub adds a file called `CNAME` to the repo. Pull it so your copy matches.
3. In Porkbun's DNS records for the domain, delete any default records, then add:

   | Type | Host | Answer |
   |---|---|---|
   | A | (blank) | 185.199.108.153 |
   | A | (blank) | 185.199.109.153 |
   | A | (blank) | 185.199.110.153 |
   | A | (blank) | 185.199.111.153 |
   | CNAME | www | YOUR-USERNAME.github.io |

4. Wait for it to take effect (minutes to about a day), then tick
   **Enforce HTTPS** on the same Pages settings screen.

## Every time you change the site

Open `sw.js` and bump the version on the first line of code
(`chriss-pool-service-v1` to `v2`, and so on). Phones that already saved
the app keep the old files until that number changes.

## Before sharing the link with customers

- [ ] Form test request arrived in Chris's inbox
- [ ] Venmo button opens Chris's profile
- [ ] No dashed boxes left on the page
- [ ] Looks right on an iPhone and an Android phone
- [ ] "Add to Home Screen" shows his logo as the icon
