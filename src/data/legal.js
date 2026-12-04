import { contact, SITE_URL } from './site.js'

/**
 * Legal documents rendered by LegalView.
 *
 * Paragraphs and list items are trusted, static HTML written here (links,
 * <strong> and <code> only) — never put user input in this file.
 *
 * Unconfirmed facts are NOT written into this file as placeholders. They are
 * tracked in docs/privacy-policy-review.md until the right person confirms
 * them. Legal/compliance review is required before the text is published.
 */

const ext = (href, label) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`

const mail = (address) => `<a href="mailto:${address}">${address}</a>`

/** Address for privacy and deletion requests: the published general enquiries inbox. */
export const PRIVACY_EMAIL = contact.emails[0].display

/** Legal entity name used in the policy. The brand name stays in site.js. */
const LEGAL_NAME = 'HiTrace Solutions Ltd'

const domain = SITE_URL.replace(/^https?:\/\//, '')

export const legalDocuments = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    lastUpdated: '4 December 2026',
    intro: 'How HiTrace Solutions collects, uses, shares and protects personal information.',
    sections: [
      {
        heading: '1. Who we are',
        body: [
          `${LEGAL_NAME} (“HiTrace Solutions”, “we”, “us”, “our”) is a technology company based in Kasoa, Ghana. Our office is on ${contact.address.street}, ${contact.address.locality}, ${contact.address.country}.`,
          `Through our businesses we provide telematics and GPS fleet tracking (through OneGPS Africa, ${ext('https://onegps.africa', 'onegps.africa')}), business software (through Azaria, ${ext('https://azariabooks.com', 'azariabooks.com')}), IoT and digital transformation services.`,
          `This policy explains how we handle personal information through this website (${domain}), our services and platforms, and our internal tools. For privacy questions and requests, including deletion requests, email ${mail(PRIVACY_EMAIL)}.`
        ]
      },
      {
        heading: '2. Information we collect',
        body: ['Depending on how you deal with us, we may collect:'],
        list: [
          '<strong>Contact details you send us</strong> — your name, email address, phone number and company, and anything you include in your message, when you email, call or message us.',
          '<strong>Account and usage data for our platforms</strong> — login details for the people our customers give access to, and information about how our platforms are used, such as access times and the features used.',
          '<strong>Vehicle and device data</strong> — for business customers who use our fleet services, data from tracking devices fitted to their vehicles and equipment, such as GPS location, speed, fuel levels and sensor readings. This data can relate to the drivers and operators of those vehicles.',
          '<strong>Website analytics</strong> — information about how visitors use this website, collected through Google Analytics as described in section 8.'
        ]
      },
      {
        heading: '3. How we use information',
        body: ['We use the information we collect to:'],
        list: [
          'provide, operate and support our services;',
          'provide fleet tracking and related services to our business customers;',
          'reply to enquiries and communicate with customers;',
          'improve our products, services and this website;',
          'meet our legal obligations.'
        ],
        after: [
          '<strong>We do not sell personal data.</strong>',
          'For fleet services, we handle location, speed, fuel and sensor readings to provide the services our business customers have contracted us for. The fleet customer — usually the driver’s employer or the vehicle owner — decides which vehicles and devices are tracked and how the data is used, and we process that data on the customer’s behalf.'
        ]
      },
      {
        heading: '4. Google user data',
        body: [
          'We run an internal publishing workflow for our own social media on a workflow automation tool hosted on our own server. The workflow signs in through Google OAuth as “HiTrace Automation” and connects to one Google account only: a Google Drive account that HiTrace Solutions owns, where we prepare our social media posts. It does not connect to the Google accounts of customers, website visitors or anyone else.',
          'The permission Google grants this connection covers all the files in that Drive account. The workflow uses it only for the files in our publishing folders, to:'
        ],
        list: [
          'read the images and captions prepared for our posts, along with the file details it needs to handle them, such as file IDs, file names and folder names;',
          'move files between the folders that make up the workflow;',
          'change a file’s sharing to “Anyone with the link” when a post is approved, so that our publishing service can fetch the image and publish it.'
        ],
        after: [
          '<strong>Who receives this data and why.</strong>',
          '<strong>Our staff</strong> — before a post is published, the workflow sends the image, its caption, its folder name and its planned date to a private internal channel of HiTrace Solutions staff through our own bot, so the post can be approved. A confirmation message is sent after each approval.',
          '<strong>Our publishing service</strong> — for each approved post, our publishing service receives the caption, a link to the image, the social media channel (such as Instagram or LinkedIn) and the scheduled time, so that it can publish the post publicly on our accounts.',
          'We do not transfer Google user data to anyone else, except where the law requires it. The images and captions are created by us to be published, and once published they are public.',
          '<strong>Public image links.</strong> When a post is approved, anyone who has the image’s link can view the image. This sharing stays in place after the post is published, until we remove it.',
          '<strong>Storage and retention.</strong> The original files stay in our Google Drive. Our automation server keeps a record of each workflow run, which can include captions, file IDs and images, and deletes these records automatically after 14 days. Approval messages stay in our private internal channel, and our publishing service keeps a history of published posts, until we delete them. Published posts stay on our social media accounts until we remove them.',
          'We do not use Google user data for advertising, and we do not sell it.',
          `HiTrace Solutions' use and transfer of information received from Google APIs will adhere to the ${ext('https://developers.google.com/terms/api-services-user-data-policy', 'Google API Services User Data Policy')}, including the Limited Use requirements.`,
          `<strong>Revoking access and deleting data.</strong> Access granted to an app through a Google account can be removed at any time at ${ext('https://myaccount.google.com/permissions', 'myaccount.google.com/permissions')}: choose the app (“HiTrace Automation”), then remove its access. Removing access stops any further use, but it does not delete data that has already been copied. To ask us to delete data we hold that came from Google — including workflow records, approval messages and publishing history — email ${mail(PRIVACY_EMAIL)}.`
        ]
      },
      {
        heading: '5. Sharing',
        body: ['We share personal information only:'],
        list: [
          'with service providers that help us operate — for website hosting and delivery, internal messaging, social media publishing and mapping — and only as much as they need to do that work for us;',
          'with the business customer a piece of fleet data belongs to;',
          'with authorities, when the law requires it.'
        ],
        after: ['We do not sell personal data, and we do not let our service providers use it for their own purposes.']
      },
      {
        heading: '6. Data storage, security and retention',
        body: [
          'We use reasonable technical and organisational safeguards to protect personal information against loss, misuse and unauthorised access, and we limit access to the people and providers who need it.',
          'We keep personal information only as long as we need it for the purpose it was collected for — for example, for the length of a customer contract and any period after it agreed with the customer — or for as long as the law requires.'
        ]
      },
      {
        heading: '7. Your rights',
        body: ['Under Ghana’s Data Protection Act, 2012 (Act 843), you can:'],
        list: [
          '<strong>ask for access</strong> — to be told whether we hold personal information about you, and to receive a copy of it;',
          '<strong>ask for correction</strong> — of information that is inaccurate, out of date, incomplete or misleading;',
          '<strong>ask for deletion</strong> — of information we no longer have a lawful reason to keep;',
          '<strong>object</strong> — to processing that causes, or is likely to cause, you unwarranted damage or distress, and to the use of your information for direct marketing.'
        ],
        after: [
          `To make a request, email ${mail(PRIVACY_EMAIL)}. Tell us what you are asking for and how we can reach you. We will need to confirm your identity before we act. The Act allows some requests to be limited or refused — for example, where we must keep information by law, or where answering would reveal information about someone else. If that applies, we will tell you why.`,
          'If you are a driver or operator of a vehicle tracked through our fleet services, your employer or the fleet operator decides how that data is used, so please raise your request with them. If you send the request to us instead, we will pass it to the fleet customer concerned and let you know we have done so.',
          `If you are not satisfied with how we handle your request, you can complain to the ${ext('https://dpc.gov.gh/for-individuals/', 'Data Protection Commission of Ghana')}.`
        ]
      },
      {
        heading: '8. Cookies and similar technologies',
        body: ['This website uses the following:'],
        list: [
          '<strong>Google Analytics.</strong> Loaded on every page to help us understand how visitors use the site. It sets cookies in your browser — named <code>_ga</code> and <code>_ga_</code> followed by an identifier — and sends Google information about your visit, such as the pages you view, your browser and device type, and your approximate location.',
          '<strong>Google Fonts.</strong> Our fonts load from Google’s servers, so your browser sends Google your IP address when a page loads.',
          '<strong>Google Maps.</strong> Our contact page includes an embedded Google Map. Loading it sends a request to Google, which may set its own cookies.',
          '<strong>Contact form.</strong> The form on our contact page does not send your details to us or to any other service. It opens your own email app with the message ready for you to review and send.'
        ],
        after: [
          'The website does not need any cookies of its own in order to work.',
          `You can block or delete cookies in your browser settings, and you can stop Google Analytics from collecting data about you with the ${ext('https://tools.google.com/dlpage/gaoptout', 'Google Analytics opt-out browser add-on')}. Blocking these cookies does not stop the website from working. How Google uses this data is described in ${ext('https://policies.google.com/privacy', 'Google’s Privacy Policy')}.`
        ]
      },
      {
        heading: '9. Children',
        body: [
          'Our services are not directed at children under 18, and we do not knowingly collect personal information from them. If you believe a child has sent us personal information, contact us and we will delete it.'
        ]
      },
      {
        heading: '10. Changes to this policy and contact details',
        body: [
          'We may update this policy from time to time. When we do, we will change the “Last updated” date at the top of this page.',
          `For questions about this policy, or to make a privacy or deletion request, email ${mail(PRIVACY_EMAIL)}. You can also write to us at ${LEGAL_NAME}, ${contact.address.street}, ${contact.address.locality}, ${contact.address.country}.`
        ]
      }
    ]
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    lastUpdated: '4 December 2026',
    intro: 'The terms that apply when you use the HiTrace Solutions website and the HiTrace Automation app.',
    sections: [
      {
        heading: '1. About these terms',
        body: [
          `These terms are set by ${LEGAL_NAME} (“HiTrace Solutions”, “we”, “us”, “our”), a technology company based in Kasoa, Ghana. They apply to:`
        ],
        list: [
          `this website, ${domain};`,
          '<strong><a href="/hitrace-automation">HiTrace Automation</a></strong>, our internal publishing workflow that connects to Google services, described in section 5.'
        ],
        after: [
          'By using this website or HiTrace Automation, you agree to these terms. If you do not agree, please do not use them.'
        ]
      },
      {
        heading: '2. Using this website',
        body: ['You may use this website to learn about HiTrace Solutions and our businesses, and to contact us. You must not:'],
        list: [
          'use the website in a way that breaks the law;',
          'try to gain unauthorised access to the website, its servers or any system connected to it;',
          'interfere with the website or its security, or put an unreasonable load on it;',
          'send us anything harmful, such as malware.'
        ]
      },
      {
        heading: '3. Content and trademarks',
        body: [
          'The text, graphics, logos and design of this website belong to HiTrace Solutions or are used with permission. The names and logos of HiTrace Solutions and our businesses are our trademarks.',
          'You may view pages and share links to them. You may not copy or reproduce the content for commercial purposes without our written permission.'
        ]
      },
      {
        heading: '4. Information on this website',
        body: [
          'We work to keep this website accurate and current, but its content is general information. It is not an offer, a quotation or professional advice. Service descriptions are summaries; the terms of any engagement are set out in the agreement for that engagement.'
        ]
      },
      {
        heading: '5. HiTrace Automation and Google services',
        body: [
          'HiTrace Automation is an internal tool. It connects through Google OAuth to a Google Drive account that HiTrace Solutions owns, so that we can prepare, approve and publish our own social media posts. It is not offered to the public or to customers, and only people authorised by HiTrace Solutions may sign in to it or connect it to a Google account.',
          `How HiTrace Automation handles data from Google — what it reads, who receives it, how long it is kept and how to revoke access — is set out in section 4 of our <a href="/privacy-policy">Privacy Policy</a>. Your use of Google services is also subject to ${ext('https://policies.google.com/terms', 'Google’s Terms of Service')}.`,
          `Access can be removed at any time at ${ext('https://myaccount.google.com/permissions', 'myaccount.google.com/permissions')}.`
        ]
      },
      {
        heading: '6. Our services',
        body: [
          'Our services — including fleet tracking, business software, digital and consulting work — are provided under separate agreements with each customer. If one of those agreements conflicts with these terms, the agreement applies.',
          'OneGPS Africa and Azaria operate their own websites and products, and their own terms apply to them.'
        ]
      },
      {
        heading: '7. Links to other websites',
        body: [
          'This website links to websites we do not operate, including those of our businesses, our social media pages and Google. These links are provided for convenience. We are not responsible for the content, terms or privacy practices of websites we do not operate.'
        ]
      },
      {
        heading: '8. Availability and liability',
        body: [
          'We provide this website and HiTrace Automation “as is”. We do not promise that they will always be available or free of errors, and we may change or withdraw them at any time.',
          'To the extent the law allows, HiTrace Solutions is not liable for any loss or damage arising from your use of, or inability to use, this website or HiTrace Automation. Nothing in these terms limits any liability that cannot be limited under the laws of Ghana.'
        ]
      },
      {
        heading: '9. Privacy',
        body: [
          'How we collect and use personal information, including Google user data, is described in our <a href="/privacy-policy">Privacy Policy</a>.'
        ]
      },
      {
        heading: '10. Changes to these terms',
        body: [
          'We may update these terms from time to time. When we do, we will change the “Last updated” date at the top of this page. Continuing to use the website or HiTrace Automation after a change means you accept the updated terms.'
        ]
      },
      {
        heading: '11. Governing law and contact',
        body: [
          'These terms are governed by the laws of Ghana, and the courts of Ghana have jurisdiction over any dispute about them.',
          `Questions about these terms can be sent to ${mail(PRIVACY_EMAIL)}, or by post to ${LEGAL_NAME}, ${contact.address.street}, ${contact.address.locality}, ${contact.address.country}.`
        ]
      }
    ]
  },
  automation: {
    eyebrow: 'Internal tool',
    title: 'HiTrace Automation',
    intro: 'The internal workflow HiTrace Solutions uses to prepare, approve and publish its own social media posts.',
    sections: [
      {
        heading: 'What HiTrace Automation is',
        body: [
          `HiTrace Automation is an internal tool run by ${LEGAL_NAME} on our own automation server. It connects through Google sign-in to one Google Drive account that HiTrace Solutions owns, where our team prepares the images and captions for our social media posts.`,
          'It is not a public product. There is no sign-up, and customers and website visitors are never asked to connect their own Google accounts. Only people authorised by HiTrace Solutions use it.'
        ]
      },
      {
        heading: 'How it works',
        body: ['For each post, the workflow:'],
        list: [
          'reads the image and caption our team has placed in a publishing folder in our Google Drive;',
          'sends them, with the folder name and planned date, to a private internal channel of HiTrace Solutions staff for approval;',
          'when a post is approved, sets the image’s sharing to “Anyone with the link” and sends the caption, image link, channel and scheduled time to our publishing service;',
          'lets our publishing service publish the post on our Instagram or LinkedIn account at the scheduled time;',
          'moves the files between workflow folders so we can see which posts are waiting, approved or published.'
        ]
      },
      {
        heading: 'Google data it uses',
        body: [
          'HiTrace Automation uses Google Drive access only for the files in our own publishing folders: to read images and captions, to move files between folders, and to change sharing so our publishing service can publish approved posts. It does not use Google user data for advertising, and it does not sell it.',
          `HiTrace Solutions' use and transfer of information received from Google APIs will adhere to the ${ext('https://developers.google.com/terms/api-services-user-data-policy', 'Google API Services User Data Policy')}, including the Limited Use requirements.`,
          'Who receives the data, how long it is kept and how to ask for deletion are set out in section 4 of our <a href="/privacy-policy">Privacy Policy</a>.'
        ]
      },
      {
        heading: 'Revoking access',
        body: [
          `Access granted to HiTrace Automation can be removed at any time at ${ext('https://myaccount.google.com/permissions', 'myaccount.google.com/permissions')}.`
        ]
      },
      {
        heading: 'Policies and contact',
        body: [
          `Use of HiTrace Automation is covered by our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms">Terms of Service</a>. For questions, email ${mail(PRIVACY_EMAIL)}.`
        ]
      }
    ]
  }
}
