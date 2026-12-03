# PSSC Foundation website

A plain HTML/CSS site with no build step. Every file in this folder goes at the root of the GitHub repo.

```
index.html         Home
scholarships.html  Scholarships
apply.html         How to apply and the application form
about.html         About and Hugh Albrecht
board.html         Board of Directors
donate.html        Donate and sponsors
contact.html       Contact form
assets/styles.css  All styles: colors at the top, then phone and tablet rules
assets/main.js     Form sending and footer year
assets/img/        Photos
```

## Put it on GitHub Pages

1. Create a new repo on GitHub, for example `pssc-foundation`.
2. Upload everything in this folder to the root of the repo. You can drag it in on the website, or use the commands below.
3. In the repo, go to **Settings → Pages**. Set **Source** to "Deploy from a branch", then pick `main` and `/ (root)`. Save.
4. In a minute or two the site is live at `https://<your-username>.github.io/pssc-foundation/`.

```
git init
git add .
git commit -m "PSSC Foundation site"
git branch -M main
git remote add origin https://github.com/<your-username>/pssc-foundation.git
git push -u origin main
```

### Custom domain (GoDaddy)

1. Go to **Settings → Pages → Custom domain**, enter the domain, and save. GitHub adds a `CNAME` file for you.
2. In GoDaddy DNS, add these records:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A **CNAME** record for `www` pointing to `<your-username>.github.io`
3. Once the domain resolves, tick **Enforce HTTPS**.

## Connect the forms (free)

Both forms (application and contact) post to Formspree. Until they're connected, they show a "not connected yet" message.

1. Make a free account at formspree.io using the Foundation's inbox, and create two forms.
2. Each form gets an ID like `xyzabcd`. Replace `YOUR_FORM_ID` with it:
   - `apply.html`, in the `<form action="...">` line
   - `contact.html`, in the `<form action="...">` line
3. Submit each form once from the live site to confirm it.

Formspree's free plan has a monthly submission limit, so check it against how many applications they expect. Web3Forms or Basin work the same way: swap the form `action` URL.

## Still to replace before launch

- [ ] **Logo.** The "P" square is a placeholder. Search for `brand-mark` in each page.
- [ ] **Photos.** `assets/img/hero.jpg` and `story.jpg` are Unsplash stock. Swap in real PSSC photos with the same file names.
- [ ] **Donate button** on `donate.html`. Replace `href="contact.html"` with the PayPal or Zeffy link (look for the TODO comment).
- [ ] **PDF forms** on `apply.html`. Add the files to a `forms/` folder and turn each row into a link (look for the TODO comment).
- [ ] **Form IDs.** See the "Connect the forms" section above.
- [ ] **Confirm with the client:**
  - the "$49K" stat;
  - the May 2, 2027 deadline;
  - Renee Miller's board title.
