# Launch checklist: moving the new site to www.tcsiowa.com

The pages in this repo use `/tcsiowa-redesign/` paths for the GitHub Pages preview. `scripts/build.py production` makes a copy for the real domain: every path rewritten to `/`, plus a `_redirects` file that sends every old tcsiowa.com address to its new page (301). Nothing needs editing by hand.

Recommended host: **Cloudflare Pages** (free). It supports the custom domain, free HTTPS, real 301 redirects and branch previews. GitHub Pages can host a custom domain too, but it can't do 301 redirects. The `.htm` files in the repo root are a fallback for that case: they forward visitors, but search engines treat them as weaker signals than real redirects.

## 1. Before launch

- [ ] Spec numbers confirmed by the floor (`docs/SPECS-TO-VERIFY.md`) and pull request #3 merged
- [ ] Real photos in place (shot list in the growth plan doc)
- [ ] Forms moved to the TCS Google account: new Apps Script deployment, real inboxes (sales@, info@, hr@), new URL pasted into `assets/js/forms.js`
- [ ] Privacy Statement reviewed by whoever handles legal (it is the 2013 text)
- [ ] ISO certificate renewed (current one valid through 11 Feb 2027); number, date, image and PDF updated
- [ ] Copyright year in the footer is current
- [ ] Decide who at TCS owns the domain registrar and DNS logins

## 2. Set up hosting (about 30 minutes)

- [ ] Create a Cloudflare account with a company email
- [ ] Workers & Pages → Create → Pages → Connect to Git → `luisgarmir/tcsiowa-redesign` (or a TCS-owned copy of the repo)
- [ ] Production branch: `main`. Build command: `python3 scripts/build.py`. Build output directory: `_site`
- [ ] Every other branch gets its own preview address automatically. The build adds a no-index header to all `*.pages.dev` addresses, so previews never show up in Google
- [ ] Open the `*.pages.dev` address Cloudflare gives you and click through every page and form

## 3. Point the domain (plan for a quiet hour; DNS can take up to a few hours)

- [ ] In Cloudflare Pages → Custom domains, add `www.tcsiowa.com` and `tcsiowa.com`
- [ ] Update DNS at the registrar as Cloudflare instructs (or move DNS to Cloudflare)
- [ ] Redirect `tcsiowa.com` → `https://www.tcsiowa.com/` (the canonical address every page already uses)
- [ ] Confirm HTTPS works with no certificate warning (the old site's certificate is expired)
- [ ] Keep email (MX records) exactly as they are, so sales@ / info@ / hr@ keep working. Double-check with IT before changing anything in DNS

## 4. Right after launch (same day)

- [ ] Visit each old address and confirm it lands on the right new page: `/capabilities.htm`, `/applications.htm`, `/quality.htm`, `/engineering.htm`, `/about.htm`, `/employment.htm`, `/request-a-quote.htm`, `/sitemap.htm`, `/privacy.htm`, `/terms.htm`
- [ ] Send one real test through each form (Quote, Contact, Careers) and confirm the emails arrive at sales@, info@ and hr@
- [ ] Google Search Console: the old site's verification tag is already on the new home page. Confirm the property, then submit `https://www.tcsiowa.com/sitemap.xml`
- [ ] Bing Webmaster Tools: same (its tag is on the home page too); submit the sitemap
- [ ] Google Analytics 4: create the property on the company account and add the tag (Claude can add it once there is a Measurement ID)
- [ ] Update the website link on Google Business Profile, Bing Places, LinkedIn and Thomasnet

## 5. First month

- [ ] Search Console → Pages: fix anything listed as "Not found (404)"
- [ ] Check that the 10 AI-search questions from the growth plan are logged once a month
- [ ] Delete the "TCS Website Forms (TEST)" project, folder and sheet from the personal Google account
