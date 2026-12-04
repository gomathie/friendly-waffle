# Privacy Policy — review handoff

**Page:** https://hitracesolutions.com/privacy-policy (also linked as "Privacy Policy" in the footer of every page; `/privacy` redirects here)
**Draft revision:** Last updated 4 December 2026. If approval comes later, change `lastUpdated` in `src/data/legal.js` to the approval date.
**Status:** Built and checked locally. **Not deployed.** It needs legal/compliance approval before it goes live.

The page itself contains no placeholders. Each statement below is written into the page as it stands. Before publishing, confirm it or change it.

---

## 1. Workflow owner (Automation / Google Drive publishing)

The automation connector available here showed no workflows, so nothing in section 4 ("Google user data") has been checked against the live workflow. Confirm each item:

| # | [TO CONFIRM] | Where it appears |
|---|---|---|
| W1 | **Application name** exactly as shown on the Google OAuth consent screen. Add it to the first paragraph of section 4. | §4 |
| W2 | **OAuth scopes granted** (for example `drive` or `drive.file`). The policy says the workflow can access only HiTrace's own Drive and does only three things: read, move and change sharing. If the scope is wider than that, say so. | §4 |
| W3 | **What is read:** image files, captions (stored where? in a file, a Sheet, a description?), file names, folder locations. Is any other metadata read? | §4 list |
| W4 | **Sharing change:** which permission is set (for example "anyone with the link – viewer")? Does it make the file publicly reachable? Is it removed after publishing, and if so when? The policy does not yet say how long the link stays public. Add this once confirmed. | §4 list |
| W5 | **What the publishing service receives:** the image file, a public link, the caption? | §4 "Who receives this data" |
| W6 | **Approval or messaging step:** do captions, images, previews or links go to any other service (messaging apps, email)? If so, list it as a recipient and give the purpose. The policy currently says our publishing service is the **only** recipient. | §4, §5 |
| W7 | **Where workflow runs** (a hosted service or self-hosted, and in which country) and **how long execution logs are kept** (execution data retention setting). The policy currently says logs are kept "only as long as we need them … and then delete them". Replace that with the confirmed period or criteria. | §4 "Storage and retention" |
| W8 | **OAuth callback URL** in the automation server's Google credential uses the intended HTTPS address, and it matches the authorized redirect URI in Google Cloud. | Google Cloud |

## 2. Website owner

| # | Item |
|---|---|
| S1 | **Google Analytics loads without consent.** `index.html` hard-codes GA4 (`G-D2QZ16XDVE`), added in commit e9db076. It loads on every page before any choice is offered. The site's own consent banner never appears, because `VITE_GA_ID` is not set. The policy (§8) describes this **accurately as it is today**. Decide whether to keep it or to switch to the built-in consent-gated loader (remove the snippet from `index.html` and set `VITE_GA_ID=G-D2QZ16XDVE` in the host's build settings). If you switch, update §8 to describe the Accept/Decline banner. |
| S2 | **Contact form** has no endpoint configured (`VITE_CONTACT_ENDPOINT` is unset in the live build). It opens the visitor's own email app. If a form service is added later, update §8 and §5. |
| S3 | The **Data Protection Commission link** (https://dpc.gov.gh/for-individuals/) could not be reached from the build machine (TLS failure). Check it in a browser. |
| S4 | **OAuth homepage:** if the HiTrace homepage is used as the OAuth application homepage, a reviewer needs to see what the Drive publishing automation does. The homepage does not explain it at present. Decide where that description goes: a short line on the homepage, or a small dedicated page set as the app homepage. The second option keeps the corporate homepage focused. Not changed in this task. |
| S5 | Verify **hitracesolutions.com** as an authorized domain (Google Search Console ownership) before submitting for verification. |
| S6 | Problems found that are not caused by this change: the LinkedIn company URL returns 404, and https://hosting.wialon.eu (on /vw) returns 400. |

## 3. Company / legal and compliance reviewer

| # | [TO CONFIRM] |
|---|---|
| L1 | The exact legal name is **HiTrace Solutions Ltd**, and the **company registration number** (kept off the page; add it if wanted). |
| L2 | **Data Protection Commission registration number.** Act 843 requires data controllers to register. Decide whether to show it on the page. |
| L3 | **Fleet agreements:** confirm the customer decides how vehicle data is processed (customer as controller, HiTrace as processor). §3 and §7 say this, and §7 sends drivers to their fleet operator first. Also confirm the **retention period after a contract ends** (§6 says "any period after it agreed with the customer"). |
| L4 | **Rights wording (§7):** confirm the conditions attached to deletion and objection, and the limits on refusal, match Act 843 and how HiTrace actually handles requests. |
| L5 | **Transfers outside Ghana:** Google, our automation and publishing services, and the hosting/CDN provider (Cloudflare) may process data abroad. The policy does not currently mention transfers outside Ghana. Decide whether a statement is needed. |
| L6 | **hitracetechnologies@gmail.com** is the privacy contact (as instructed). Confirm someone monitors it. The site's other published addresses use @hitracesolutions.com. |
| L7 | **Terms of Use** at https://hitracesolutions.com/terms: the existing text has a "Last updated" date added, but it has **not been legally reviewed**. Flagged because the Terms of Service URL is required in the submission if this is an **external production** OAuth app. Approve the text, or replace it, before using that URL. |

---

## Google Auth Platform → Branding (not changed by this task)

- Privacy policy URL: `https://hitracesolutions.com/privacy-policy` (the same URL as the footer link)
- Terms of service URL: `https://hitracesolutions.com/terms` (after L7)
- Authorized domain: `hitracesolutions.com` (after S5)
- Application homepage: see S4

Google Cloud settings changes and the verification submission are outside this task.

## After approved deployment, verify

1. Signed out (private window): https://hitracesolutions.com/privacy-policy returns HTTP 200, stays on hitracesolutions.com, and shows the policy, not "Page not found". The host returns 200 for any path, so check the rendered content as well as the status code.
2. The footer "Privacy Policy" link works on the homepage, /about, /contact and /businesses/onegps-africa.
3. Mobile width (about 375px): no horizontal scroll, and links wrap.
4. Both Google links open: the User Data Policy link and myaccount.google.com/permissions.
