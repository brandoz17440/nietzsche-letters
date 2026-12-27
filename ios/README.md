# The iPhone app

The app shows the same pages as the website, from inside the phone, with three things the website cannot do: an “On this day” widget, letters in iPhone search, and the iPhone’s share sheet. It leaves out the private letters and the code that opens them.

You need no Mac. GitHub builds, signs and uploads the app.

## Before you submit

Get written permission from Nietzsche Source first. `Store/permission-email.md` holds a draft. Their licence does not allow anyone to share a translation, and Apple can ask for proof.

## Your steps

1. **Join the Apple Developer Program** at https://developer.apple.com/programs/enroll/ as an individual. Your legal name appears in the App Store as the seller.
2. **Find your Team ID** at https://developer.apple.com/account under Membership details.
3. **Register the two app names Apple uses internally** at https://developer.apple.com/account/resources/identifiers under Identifiers, +, App IDs, App. Tick no extra capabilities.
   - `io.github.brandoz17440.nietzscheletters`
   - `io.github.brandoz17440.nietzscheletters.widget`
4. **Create the app** at https://appstoreconnect.apple.com under Apps, +, New App. Platform iOS, language English (Australia), the first of the two names above, and `nietzsche-letters` as the SKU.
5. **Create a key** in App Store Connect under Users and Access, Integrations, App Store Connect API, Team Keys. Give it the **Admin** role, which Apple’s cloud signing needs. Download the `.p8` file. Apple lets you download it once.
6. **Give GitHub the key** in this repository under Settings, Secrets and variables, Actions, New repository secret. Type these yourself, and never paste them into a chat or a file here.

   | Secret | Value |
   | --- | --- |
   | `APPLE_TEAM_ID` | the Team ID from step 2 |
   | `ASC_KEY_ID` | the key’s ID |
   | `ASC_ISSUER_ID` | the issuer ID shown above the list of keys |
   | `ASC_PRIVATE_KEY` | everything in the `.p8` file, opened in Notepad |

7. **Upload a build**: Actions, “iPhone app, upload to Apple”, Run workflow.
8. **Try it on your iPhone** with Apple’s TestFlight app. In App Store Connect, open TestFlight and add yourself as an internal tester.
9. **Fill in the listing** from `Store/listing.md`, add the pictures in `Store/screenshots`, choose the build and press Add for Review.

An Admin key can do anything in your developer account. If you think someone else has seen it, revoke it in App Store Connect.

## For whoever works on the code

| Path | Holds |
| --- | --- |
| `make_web.py` | Makes the app’s copy of the site, the search index and the widget’s lines. It stops if the site’s code has moved under it |
| `web/` | The bridge script and the styles only the app uses |
| `App/` | The Swift app |
| `Widget/`, `Shared/` | The widget |
| `project.yml` | XcodeGen’s description of the project |
| `ci/shots.sh` | Runs the app on a simulated iPhone and photographs it |
