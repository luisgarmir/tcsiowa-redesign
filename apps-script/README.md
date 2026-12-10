# TCS website forms: Google Apps Script setup

The Request a Quote, Contact and Careers forms post to a small Google Apps Script web app. For each submission it:

- emails the details to the right inbox (quotes to sales@, contact to info@, careers to hr@), with the files attached and Reply-To set to the sender;
- saves the uploaded files in a private Google Drive folder, one subfolder per submission;
- adds a row to a Google Sheet, so there is a record even if an email is missed.

Two files:

- `Code.gs` goes into Google Apps Script.
- `forms.js` goes on the website (already in `assets/js/forms.js`).

## 1. Pick the Google account

Use a company-owned Google account, not a personal one, so the forms keep working if someone leaves. Emails, files and the log all live in this account.

- **Google Workspace account:** up to 1,500 email recipients a day.
- **Free Gmail account** (for example `tcs.webforms@gmail.com`): up to 100 a day. That's plenty for these forms.

## 2. Create the script (about 10 minutes)

1. Signed in as that account, go to <https://script.google.com>, then **New project**. Name it "TCS Website Forms".
2. Delete the sample code, then paste in all of `Code.gs`.
3. At the top, check `CONFIG.RECIPIENTS`. To send one form to several people, separate the addresses with commas.
4. In the function list, choose **setup**, then **Run**. Approve the permissions. Google warns that the app isn't verified: click **Advanced**, then **Go to TCS Website Forms**. It's your own script.
   The log shows links to the new Drive folder and sheet. Share them with whoever needs access.
5. Click **Deploy > New deployment > Select type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**. The website's visitors aren't signed in, so this is required.
6. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.

## 3. Connect the website

1. Copy `forms.js` to `assets/js/forms.js`.
2. In `forms.js`, replace `PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE` with the web app URL.
3. On the three form pages (`request-a-quote/`, `contact/`, `careers/`), add this after the `main.js` line:

   ```html
   <script src="/tcsiowa-redesign/assets/js/forms.js" defer></script>
   ```

   Once the site moves to tcsiowa.com, the path becomes `/assets/js/forms.js`.
4. Optional cleanup: in `main.js`, delete the block that starts with `/* Form submit -> success state`. `forms.js` already takes over from it, so this just removes dead code.

You don't need to change the HTML forms. `forms.js` tells the forms apart by their existing `data-success-target`.

## 4. Test

1. Send each form once with your own email address, and attach a small PDF to the quote form.
2. Check that each email arrives at the right inbox, not in spam. Hitting Reply should address the sender.
3. Check that the file is in the Drive folder and the row is in the sheet.

If mail from the script lands in spam at tcsiowa.com, ask IT to allow the sending account's address.

## Limits and protection

- **Files:** up to 5 files and 15 MB in total. Accepted types are PDF, STEP/STP, IGES, DWG, DXF, SolidWorks and Parasolid files, STL, images, Office files, TXT and ZIP. Larger files get a message asking the sender to email them instead. To change the limits, edit `MAX_TOTAL_MB` in both files; Gmail caps attachments at 25 MB per email.
- **Spam:** the forms include a hidden field that bots fill in, ignore anything sent within 3 seconds of the page loading, and accept at most 5 submissions an hour from one email address. If spam still gets through, add Cloudflare Turnstile later.
- **Not connected:** if the URL is missing, the form shows a phone number and email address. It never shows a fake thank-you.

## Changing the script later

After you edit `Code.gs`, go to **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**. The URL stays the same. If you create a brand-new deployment instead, you get a new URL, and you'll have to update `forms.js` with it.
