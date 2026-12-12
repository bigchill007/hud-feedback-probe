# Heads-up feedback probe: put it online and collect responses

Two parts: a Google Sheet that stores answers, and the page on GitHub Pages. About 15 minutes.

> Already set up: responses go to the Google Sheet "Smart glasses feedback form: responses" (vijaymohan1567@gmail.com), through the Apps Script project "Smart glasses feedback form collector". The steps below are for setting it up again from scratch.

## 1. Make the response sheet (Google Apps Script)

1. Create a new Google Sheet, for example "HUD probe responses".
2. In the sheet, open **Extensions > Apps Script**.
3. Delete what is there, paste in everything from `Code.gs`, and save.
4. Click **Deploy > New deployment**. Choose type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then allow the permissions Google asks for.
6. Copy the **Web app URL** (it ends in `/exec`).

## 2. Connect the page

1. Open `index.html` in a text editor.
2. Near the top of the script, paste the URL between the quotes:
   `const ENDPOINT = "https://script.google.com/macros/s/.../exec";`
3. Save. The yellow "Preview mode" bar disappears once a URL is set.

## 3. Put it on GitHub Pages

1. Create a new repository on GitHub (for example `hud-feedback-probe`).
2. Upload `index.html` (the other files are not needed on the site).
3. Go to **Settings > Pages**. Under "Build and deployment", pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute, the site is live at `https://<your-username>.github.io/hud-feedback-probe/`.

## 4. Test it

1. Open the link on your phone and submit one test answer.
2. Check that a new row appears in the "Responses" tab of the sheet. Delete the test row afterwards.
3. Share the link, or turn it into a QR code.

## Notes

- Respondents do not need a Google or GitHub account, and the page does not collect names or emails.
- If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version**, or the old code keeps running.
- The page saves answers on the respondent's device until they submit, so a refresh does not lose them.
