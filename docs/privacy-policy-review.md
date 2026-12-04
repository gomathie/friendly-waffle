# Privacy Policy: review handoff

**Page:** https://hitracesolutions.com/privacy-policy. Every page links to it as "Privacy Policy" in the footer, and `/privacy` redirects to it.
**Draft revision:** Last updated 4 December 2026. If approval comes on a later date, change `lastUpdated` in `src/data/legal.js` to that date.
**Approver:** site owner (you). **Who handles privacy and deletion requests:** management, through info@hitracesolutions.com.
**Status:** The page is built and checked locally. It is **not deployed** and is waiting for your approval.

The page itself has no placeholders. The open items below are facts that the page states and that need a final check.

## Decisions recorded (4 December 2026)

| Topic | Decision | What the page says |
|---|---|---|
| Privacy contact | info@hitracesolutions.com | §1, §4, §7, §10 |
| Fleet data | The fleet customer controls the data and HiTrace processes it for them | §3; §7 directs drivers to their employer and says requests sent to HiTrace are passed to the employer |
| Google Analytics | Keep it loading on every page (no consent banner) | §8 describes GA, its `_ga` cookies and the opt-out add-on |
| Drive public links | Keep "Anyone with the link" sharing after posting | §4 says the link stays in place until removed |
| workflow run data | Kept for 14 days (default) | §4 |
| Registration number | Not shown on the page | — |
| Terms of Use | Review as is, together with the privacy page | /terms |

## Still to confirm

### Automation / Google workflow owner
| # | [TO CONFIRM] |
|---|---|
| W1 | **Rename the OAuth app from its default name to "HiTrace Automation"** in Google Auth Platform → Branding before publishing, because the page refers to the app as "HiTrace Automation". |
| W2 | **Exact OAuth scopes** on the Data access page. The page says the connection has access to *all files in the Drive account*, which matches the standard Drive credential. If the scope turns out to be narrower, adjust §4. |
| W3 | **14-day retention**: the person who hosts the automation server should confirm that execution pruning is on and the maximum age is 14 days (336 hours). |
| W4 | **Callback URL** in the automation server's Google Drive credential is `[automation server callback URL]`, and it matches the authorized redirect URI in Google Cloud. |

### Website owner
| # | Item |
|---|---|
| S1 | **Search Console**: check that hitracesolutions.com is a *verified* domain. It is already listed as an authorized domain. |
| S2 | **OAuth app homepage**: if you use the HiTrace homepage, note that it does not describe the Drive publishing automation. A short dedicated page would explain the app to a Google reviewer without changing the corporate homepage. |
| S3 | Open the **Data Protection Commission link** (https://dpc.gov.gh/for-individuals/) in a browser. The link checker could not reach it from the build machine. |
| S4 | Problems not caused by this change: the LinkedIn company URL returns 404, and https://hosting.wialon.eu on /vw returns 400. |
| S5 | If a contact-form service (`VITE_CONTACT_ENDPOINT`) or the consent banner is enabled later, update §5 and §8. |

### Approver (you)
| # | Item |
|---|---|
| L1 | Read the whole page and the /terms page, then approve both. |
| L2 | Transfers outside Ghana are not covered. Google, our messaging and publishing services, and Cloudflare may process data abroad. Decide whether the page needs a statement about this. |
| L3 | Make sure management checks info@hitracesolutions.com for privacy and deletion requests, and knows how to delete the workflow runs, approval messages and publishing history that §4 lists. |

## Google Auth Platform: values to enter (after approval and deploy)

- App name: **HiTrace Automation**
- Privacy policy URL: `https://hitracesolutions.com/privacy-policy`
- Terms of service URL: `https://hitracesolutions.com/terms`
- Authorized domain: `hitracesolutions.com`
- Current status: External, Testing. Move it to Production only after the privacy page is live.

## After deploy, verify

1. In a private window, open https://hitracesolutions.com/privacy-policy. Check that the policy itself appears, not "Page not found", and that you stay on hitracesolutions.com. The host returns HTTP 200 for any path, so the status code alone proves nothing.
2. Check that the footer "Privacy Policy" link works on the homepage, /about, /contact and /businesses/onegps-africa.
3. On a phone, check that the page does not scroll sideways and that links wrap.
4. Open both Google links: the User Data Policy and myaccount.google.com/permissions.
