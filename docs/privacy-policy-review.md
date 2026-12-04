# Privacy Policy and Terms of Service: review handoff

**Status (4 December 2026):** Both pages are **live**. The site owner approved them for publication. No lawyer has reviewed either page.

| Page | URL | Live in commit |
| --- | --- | --- |
| Privacy Policy | <https://hitracesolutions.com/privacy-policy> (`/privacy` redirects here) | e06f9ca (content in 085ba43) |
| Terms of Service | <https://hitracesolutions.com/terms> | bb93510 |

The content of both pages is in `src/data/legal.js`. Both show "Last updated: 4 December 2026". Update `lastUpdated` whenever the text changes.

**Approver:** site owner. **Privacy and deletion requests:** handled by management through info@hitracesolutions.com.

## Done

### Website

- [x] The `/privacy-policy` page contains all ten sections, including §4 "Google user data". §4 includes the required Limited Use sentence, linked to the Google API Services User Data Policy, and the myaccount.google.com/permissions revoke link.
- [x] §4 describes the workflow as the workflow owner confirmed it. It names the app as HiTrace Automation, connected to one company Drive account with access to every file in that account. It also covers the internal approval channel, what the publishing service receives, the public "Anyone with the link" sharing, the 14-day retention of workflow run records, and how long approval messages and publishing history are kept.
- [x] §8 matches what the live site actually loads: Google Analytics on every page with no consent banner, Google Fonts, a Google Maps embed on /contact, and a contact form that opens the visitor's own email app.
- [x] The page shows no placeholders. Facts not yet confirmed are listed below.
- [x] The "Privacy Policy" link in the footer of every page now goes to `/privacy-policy`, and so does the cookie banner's link.
- [x] The sitemap lists `/privacy-policy` and `/terms`.
- [x] `/terms` has been rewritten as **Terms of Service** in 11 sections. It covers the website and HiTrace Automation, with links to the Privacy Policy, Google's Terms of Service and the revoke page. The governing law is Ghana's.

### Verified on the live site (signed-out browser, 4 December 2026)

- [x] `/privacy-policy` and `/terms` return HTTP 200, stay on hitracesolutions.com, and show the actual pages, not "Page not found".
- [x] The footer "Privacy Policy" link is present on `/`, `/about`, `/contact` and `/businesses/onegps-africa`.
- [x] The Google User Data Policy link, the myaccount.google.com/permissions link, the Google Terms of Service link and the info@ mailto links are all on the pages and open in a new tab where they should.
- [x] The layout was checked at desktop width and at 500px on the local build. It has not been checked on a real phone.

## Decisions recorded (4 December 2026)

| Topic | Decision | Where |
| --- | --- | --- |
| Privacy contact | info@hitracesolutions.com | Privacy §1, §4, §7, §10; Terms §11 |
| Fleet data | The fleet customer controls the data and HiTrace processes it for them | Privacy §3 and §7: drivers go to their employer, and requests sent to HiTrace are passed on |
| Google Analytics | Keep it loading on every page (no consent banner) | Privacy §8 |
| Drive public links | Keep "Anyone with the link" sharing after posting | Privacy §4 |
| Workflow run data | Kept for 14 days | Privacy §4 |
| Third-party tools | Not named on the site. The pages say "automation server", "internal channel" and "publishing service" so the vendors we use aren't exposed | Privacy §4, §5; `/hitrace-automation` |
| Registration number | Not shown on either page | — |
| Terms | Publish the rewritten Terms of Service | `/terms` |

## Still to do

### Google Auth Platform → Branding (workflow owner)

| # | Item |
| --- | --- |
| G1 | **Rename the app on the consent screen to "HiTrace Automation".** Both pages already use this name. |
| G2 | Set the privacy policy link to `https://hitracesolutions.com/privacy-policy`, the same URL as the footer link. |
| G3 | Set the terms of service link to `https://hitracesolutions.com/terms`. |
| G4 | Check the exact **OAuth scopes** on the Data access page. Privacy §4 says the connection has access to *all files in the Drive account*. If the scope is narrower, update §4. |
| G5 | Check that the **callback URL** in the automation server's Google Drive credential matches the authorized redirect URI. |
| G6 | Once G1–G5 are done and S1 is verified, move the app from **Testing to Production**. It is currently External, Testing. |

### Automation server

| # | Item |
| --- | --- |
| W1 | **Confirm the 14-day retention:** execution pruning must be on with a maximum age of 14 days (336 hours). The page already states 14 days as fact. |

### Website owner

| # | Item |
| --- | --- |
| S1 | Verify **hitracesolutions.com in Google Search Console**. It is already listed as an authorized domain. |
| S2 | **OAuth app homepage:** the HiTrace homepage does not describe the Drive publishing automation. If Google's reviewer needs that explained, add a short dedicated page rather than changing the corporate homepage. |
| S3 | Open the **Data Protection Commission link** (<https://dpc.gov.gh/for-individuals/>) in a browser. The link checker could not reach it from the build machine. |
| S4 | Fix two broken links that predate this work: the LinkedIn company URL returns 404, and <https://hosting.wialon.eu> on `/vw` returns 400. |
| S5 | If a contact-form service (`VITE_CONTACT_ENDPOINT`) or the consent banner is turned on later, update Privacy §5 and §8. |
| S6 | Check both pages on a real phone. |

### Owner / management

| # | Item |
| --- | --- |
| L1 | **Legal review:** neither page has been reviewed by a lawyer. Terms §8 (liability) and §11 (Ghana courts) are the main commitments to check. |
| L2 | **Transfers outside Ghana** are not covered. Google, our messaging and publishing services, and Cloudflare may process data abroad. Decide whether the Privacy Policy needs a statement about this. |
| L3 | Make sure management checks info@hitracesolutions.com for privacy and deletion requests and knows how to delete the workflow run records, approval messages and publishing history listed in Privacy §4. |
