SKRAAL DELIGHTS - PUBLIC POLICY WEBSITE (for GitHub Pages)

Files: index.html, terms.html, driver-terms.html, store-terms.html, privacy.html, driver-privacy.html,
       store-privacy.html, refunds.html,
       delete-account.html, style.css, script.js, assets/ (logos), .nojekyll

BEFORE YOU PUBLISH
 - Have a South African attorney read the wording, and check your exact registered company name
   on your CIPC certificate (it usually ends in (Pty) Ltd).

PUBLISH ON GITHUB (free)
 1. Use your existing repo (skraal-delights-legal) or create a new PUBLIC one.
    (NEVER make your backend or app repos public.)
 2. Upload ALL files and the assets folder from this folder (keep .nojekyll) -> Commit.
    Replace the old files so the new design and pages go live.
 3. Repo -> Settings -> Pages -> Source: "Deploy from a branch" -> Branch: main, folder: / (root) -> Save.

Google Play links (base: https://starpro5510.github.io/skraal-delights-legal/):
  Customer app privacy policy : .../privacy.html
  Driver Partner Terms        : .../driver-terms.html
  Store Partner Terms         : .../store-terms.html
  Driver app privacy policy   : .../driver-privacy.html
  Store Management privacy    : .../store-privacy.html
  Account deletion (all apps) : .../delete-account.html

DIRECT APP DOWNLOADS (downloads.html)
 - downloads.html shows the customer, driver and store management Android apps. It reads downloads/apps.json.
 - To publish an APK: put the file in the downloads folder and update downloads/apps.json (or run publish-app-update.ps1 from the
   skraal-app-update-tools folder). An empty "apk" value shows "Coming soon" instead of a download button.
 - Never put keystores, key.properties, .env files or backend code in this repository.
