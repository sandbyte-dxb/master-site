import type { BlogPostContent } from "../types";

// Blog 13: visible content, converted from the handoff page 13-passwordless-authentication-vs-mfa-in-business-security.html. The SEO is in ../seo/passwordless-authentication-vs-mfa-in-business-security.seo.ts
export const passwordlessAuthenticationVsMfaInBusinessSecurity: BlogPostContent = {
  "slug": "passwordless-authentication-vs-mfa-in-business-security",
  "category": "Cybersecurity",
  "title": [
    "Passkeys & Phishing-Resistant MFA",
    "for Microsoft 365"
  ],
  "hero": {
    "src": "/assets/images/blog/passwordless-authentication-vs-mfa-in-business-security/hero.jpg",
    "alt": "Person signing in on a laptop at a wooden desk",
    "width": 1856,
    "height": 654,
    "position": "38% 50%"
  },
  "card": {
    "src": "/assets/images/blog/passwordless-authentication-vs-mfa-in-business-security/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/passwordless-authentication-vs-mfa-in-business-security/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Person typing on a laptop that shows a security presentation slide"
  },
  "dek": "How passkeys work as phishing-resistant multifactor authentication (MFA) in Microsoft Entra ID, and how to roll them out without locking people out.",
  "date": "2026-12-29",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>A passkey replaces a password with a cryptographic key unlocked by the user's fingerprint, face or PIN. In Microsoft Entra ID, a passkey counts as multifactor authentication and resists phishing, because it only works on the genuine sign-in site. SMS and one-time codes can be phished; passkeys cannot be relayed the same way. Roll out by user group, starting with admins and anyone who still relies on SMS or voice codes, because Microsoft stops providing those codes in Entra ID from February 1, 2027. Plan for lost devices and account recovery before you enforce.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Passkeys satisfy MFA requirements and resist phishing.",
      "SMS, voice and one-time codes remain open to phishing and interception.",
      "Microsoft-provided SMS and voice codes end on February 1, 2027 for most users, and on July 1, 2027 for Global Administrators and external users.",
      "Entra ID supports device-bound passkeys, synced passkeys and passkeys in Microsoft Authenticator.",
      "Plan recovery for lost devices before you require passkeys."
    ]
  },
  "body": "<h2 class=\"big\" id=\"why-ordinary-mfa-is-no-longer-enough\">Why Ordinary MFA Is No Longer Enough</h2>\n<p>A May 2023 Microsoft study of business accounts found that MFA reduced the risk of account compromise by 99.22%. Common MFA methods, such as SMS codes, voice calls and one-time codes, still share a weakness: a user can be tricked into typing or approving them on a fake sign-in page. Attackers relay the code to the real site in real time and take over the session.</p>\n<p>Phishing-resistant methods close that gap. The credential is tied to the real website, so a look-alike page cannot use it.</p>\n<h2 id=\"what-changes-in-2027\">What Changes in 2027</h2>\n<p>Microsoft is retiring the SMS and voice sign-in codes it provides in Entra ID. Passkeys have been the default sign-in experience since September 1, 2026.</p>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\"><tr><th scope=\"col\">Date</th><th scope=\"col\">What happens</th><th scope=\"col\">Who it affects</th></tr>\n<tr><td><strong>September 1, 2026</strong></td><td>Passkeys became the default, and users are prompted to register one at sign-in.</td><td>Users enabled for SMS or voice</td></tr>\n<tr><td><strong>February 1, 2027</strong></td><td>Microsoft-provided SMS and voice codes end.</td><td>All users except Global Administrators and external users</td></tr>\n<tr><td><strong>July 1, 2027</strong></td><td>Microsoft-provided SMS and voice codes end for the remaining accounts.</td><td>Global Administrators and external users</td></tr></table></div>\n<p>After each date, an affected user whose only method is SMS or voice must register a passkey before they can sign in, and there is no opt-out. A business with a regulatory or operational need to keep these codes can connect its own telephony provider through the Microsoft Security Store. That option does not support signing in with an SMS code alone.</p>\n<h2 id=\"what-a-passkey-is\">What a Passkey Is</h2>\n<p>A passkey is a sign-in credential based on the FIDO2 standard. Users unlock it with a fingerprint, face recognition or PIN, and the private key remains on their device or in a protected account. Because no reusable credential is sent over the network and each passkey works only on the site it was registered for, attackers cannot reuse it through a fake sign-in page.</p>\n<p>Microsoft describes passkeys as phishing-resistant credentials that can serve as an MFA method when combined with device biometrics or a PIN.</p>\n<h2 id=\"passkey-options-in-microsoft-entra-id\">Passkey Options in Microsoft Entra ID</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Type</th><th scope=\"col\">Where it lives</th><th scope=\"col\">Suits</th></tr>\n<tr><td>Device-bound passkey on a FIDO2 security key</td><td>A physical key</td><td>Admins and high-risk roles; shared devices</td></tr>\n<tr><td>Windows Hello for Business</td><td>The user's Windows device</td><td>Staff on managed Windows laptops</td></tr>\n<tr><td>Passkey in Microsoft Authenticator</td><td>The user's phone</td><td>Most staff with a company or personal phone</td></tr>\n<tr><td>Synced passkey</td><td>A platform account, such as Apple or Google, synced across devices</td><td>Broad rollout where convenience matters</td></tr>\n</table></div>\n<p>Device-bound passkeys support attestation, a check that confirms the make and model of each security key. This allows IT to approve only keys that meet the company's security standards. Synced passkeys are easier to use across devices. Many businesses use device-bound keys for admins and synced or Authenticator passkeys for everyone else.</p>\n<h2 id=\"rollout-plan\">Rollout Plan</h2>\n<div class=\"phase\"><div class=\"when solo\">Prepare</div>\n<ul class=\"pt\">\n<li>Check device readiness: supported operating system versions on laptops and phones.</li>\n<li>Enable the Passkey (FIDO2) method in the Entra authentication methods policy for a pilot group to identify and resolve issues before the wider rollout.</li>\n<li>Decide which passkey types you allow for which groups.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when solo\">Enroll</div>\n<ul class=\"pt\">\n<li>Enroll admins and IT staff first, followed by finance, executives and all other staff.</li>\n<li>Let users register through Security info, with a short guide and helpdesk support.</li>\n<li>Require users to register at least two methods, such as an Authenticator passkey plus a security key or Windows Hello. A second method keeps staff connected if a device is lost.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when solo\">Enforce</div>\n<ul class=\"pt\">\n<li>Protect sensitive apps and admin roles first with a Conditional Access policy that accepts only passkeys and other phishing-resistant methods.</li>\n<li>Extend to all users once registration is high and the helpdesk is ready.</li>\n<li>Find users who still rely on SMS or voice, and move them to a passkey before their retirement date in 2027.</li>\n</ul></div>\n<h2 id=\"plan-for-lost-devices-and-recovery\">Plan for Lost Devices &amp; Recovery</h2>\n<p>The main risk in a passkey rollout is locking people out. Decide these before you enforce:</p>\n<ul class=\"pt\">\n<li><strong>Backup methods:</strong> every user has a second phishing-resistant method registered.</li>\n<li><strong>Identity verification:</strong> agree on how the helpdesk verifies a caller's identity, which prevents attackers from impersonating staff to obtain access. After verification, the helpdesk can issue a Temporary Access Pass, a time-limited code that allows the user to sign in once and register a new passkey.</li>\n<li><strong>Lost device process:</strong> remove the old passkey from the user's account and the device from management, so that a lost device cannot be used to access company data.</li>\n<li><strong>Break-glass accounts:</strong> keep emergency admin accounts outside normal sign-in policies to preserve administrative access during an outage. Protect and monitor these accounts closely.</li>\n</ul>\n<h2 id=\"a-note-on-regulation\">A Note on Regulation</h2>\n<p>The UAE Central Bank required banks to phase out SMS and email one-time passwords by March 2026, in favor of in-app approval. Check whether any sector rules apply to your business. Phishing-resistant sign-in is a sound security practice in either case.</p>\n<p>GS IT configures <a href=\"/microsoft-365\">Microsoft 365</a>, <a href=\"/microsoft-intune\">Intune</a> and Entra security for UAE businesses as a Microsoft Solutions Partner for Security.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Is a passkey the same as MFA?",
        "answer": "In Microsoft Entra ID, a passkey satisfies <a href=\"/identity-and-access-management-solutions\">MFA requirements</a> on its own, because it combines something you have (the device or key) with a biometric or PIN."
      },
      {
        "question": "Can passkeys be phished?",
        "answer": "They are designed to resist phishing. The credential only works on the genuine site it was registered for, so a fake page cannot use it."
      },
      {
        "question": "What if a user loses their phone?",
        "answer": "Verify the user's identity first, then remove the old passkey and issue a Temporary Access Pass so they can register a new method. Registering two methods per user reduces these calls."
      },
      {
        "question": "Should we turn off SMS codes?",
        "answer": "Yes. Microsoft ends its own SMS and voice codes in <a href=\"/microsoft-entra\">Entra ID</a> on February 1, 2027, and on July 1, 2027 for Global Administrators and external users. After that, anyone whose only method is SMS or voice must register a passkey to sign in. Move those users early, and keep a controlled recovery process for people who lose devices."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://learn.microsoft.com/entra/identity/authentication/concept-authentication-passkeys-fido2\" rel=\"nofollow noopener\">Microsoft Learn: passkeys (FIDO2) in Microsoft Entra ID</a>",
      "<a href=\"https://learn.microsoft.com/entra/identity/authentication/how-to-deploy-phishing-resistant-passwordless-authentication\" rel=\"nofollow noopener\">Microsoft Learn: plan a phishing-resistant passwordless deployment</a>",
      "<a href=\"https://learn.microsoft.com/entra/identity/authentication/how-to-enable-authenticator-passkey\" rel=\"nofollow noopener\">Microsoft Learn: enable passkeys in Microsoft Authenticator</a>",
      "<a href=\"https://www.microsoft.com/research/publication/how-effective-is-multifactor-authentication-at-deterring-cyberattacks/\" rel=\"nofollow noopener\">Microsoft Research: How effective is multifactor authentication at deterring cyberattacks?</a>",
      "<a href=\"https://gulfnews.com/business/banking/new-rule-uae-banks-to-stop-sending-otps-via-sms-and-email-from-july-25-1.500209071\" rel=\"nofollow noopener\">Gulf News: UAE banks to stop sending OTPs via SMS and email</a>",
      "<a href=\"https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement\" rel=\"nofollow noopener\">Microsoft Learn: passkeys by default and retirement of Microsoft-provided SMS and voice authentication</a>"
    ]
  },
  "toc": [
    {
      "id": "why-ordinary-mfa-is-no-longer-enough",
      "label": "Why Ordinary MFA Is No Longer Enough"
    },
    {
      "id": "what-changes-in-2027",
      "label": "What Changes in 2027"
    },
    {
      "id": "what-a-passkey-is",
      "label": "What a Passkey Is"
    },
    {
      "id": "passkey-options-in-microsoft-entra-id",
      "label": "Passkey Options in Microsoft Entra ID"
    },
    {
      "id": "rollout-plan",
      "label": "Rollout Plan"
    },
    {
      "id": "plan-for-lost-devices-and-recovery",
      "label": "Plan for Lost Devices & Recovery"
    },
    {
      "id": "a-note-on-regulation",
      "label": "A Note on Regulation"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Microsoft Security",
    "text": "Entra, Intune and Defender configured and managed by a Microsoft Solutions Partner for Security.",
    "cta": {
      "text": "See Microsoft security",
      "href": "/microsoft-365-security"
    }
  },
  "cta": {
    "heading": "Still relying on SMS codes?\nPlan your passkey rollout.",
    "text": "We will review your Entra authentication settings and plan a staged move to phishing-resistant sign-in.",
    "buttons": [
      {
        "text": "Review my sign-in security",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See Microsoft security",
        "href": "/microsoft-365-security",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "top-7-email-threats-in-uae",
    "why-migrate-to-microsoft-365",
    "ransomware-in-uae-prepare-for-ai-powered-cyberattacks"
  ]
};
