import type { BlogPostContent } from "../types";

// Blog 17: visible content, converted from the handoff page 17-top-7-email-threats-in-uae.html. The SEO is in ../seo/top-7-email-threats-in-uae.seo.ts
export const top7EmailThreatsInUae: BlogPostContent = {
  "slug": "top-7-email-threats-in-uae",
  "category": "Cybersecurity",
  "title": [
    "Business Email Threats & Controls",
    "for UAE Teams"
  ],
  "hero": {
    "src": "/assets/images/blog/top-7-email-threats-in-uae/hero.jpg",
    "alt": "Laptop showing an email flagged with a suspicious link warning",
    "width": 1856,
    "height": 654,
    "position": "88% 50%"
  },
  "card": {
    "src": "/assets/images/blog/top-7-email-threats-in-uae/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/top-7-email-threats-in-uae/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Laptop showing an Outlook inbox with a phishing warning on a suspicious invoice email"
  },
  "dek": "Each common email threat paired with the controls that address it, how staff should report it and who responds.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Most email attacks follow a few common patterns, such as phishing for passwords, fake invoices and messages that impersonate executives. Each threat needs a technical control, a business process and a simple way for staff to report it. Email filtering and phishing-resistant multifactor authentication (MFA) reduce the risk, and a phone call to confirm any change in payment details stops many fraud attempts. A report button with a named responder helps staff flag threats early.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Pair each threat with a technical control and a process control.",
      "Payment changes should always be verified by phone using a known number.",
      "Publish Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM) and Domain-based Message Authentication, Reporting and Conformance (DMARC) for your domains.",
      "Make reporting easy and respond quickly to each report."
    ]
  },
  "body": "<h2 class=\"big\" id=\"why-email-remains-the-main-entry-point\">Why Email Remains the Main Entry Point</h2>\n<p>Email reaches all staff, accepts messages from anyone and carries requests that people act on: pay this invoice, sign in here, open this file. Attackers exploit that trust. The table below lists threats that are common for UAE businesses and the controls that address each one.</p>\n<h2 id=\"threats-and-controls\">Threats &amp; Controls</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c4\">\n<tr><th scope=\"col\">Threat</th><th scope=\"col\">What it looks like</th><th scope=\"col\">Technical controls</th><th scope=\"col\">Process controls</th></tr>\n<tr><td><strong>Credential phishing</strong></td><td>A fake Microsoft 365, bank or courier sign-in page</td><td>Email filtering, link scanning, phishing-resistant MFA</td><td>Staff training; report button</td></tr>\n<tr><td><strong>Invoice and payment fraud</strong></td><td>A supplier \"changes bank details\", often from a compromised or look-alike domain</td><td>Look-alike domain detection, external sender tagging</td><td>Verify every payment change by phone using a number on file</td></tr>\n<tr><td><strong>Executive impersonation</strong></td><td>An urgent request from the \"CEO\" for a transfer or gift cards</td><td>Impersonation protection, display name checks</td><td>Approval rules for payments; no exceptions for urgency</td></tr>\n<tr><td><strong>Malicious attachments</strong></td><td>Invoices, shipping notices or voicemail files carrying malware</td><td>Attachment sandboxing, endpoint protection</td><td>Block risky file types; report unexpected attachments</td></tr>\n<tr><td><strong>Account takeover</strong></td><td>A real supplier or colleague mailbox sends a fraudulent request</td><td>MFA, sign-in risk alerts, mailbox rule monitoring</td><td>Out-of-band confirmation for sensitive requests</td></tr>\n<tr><td><strong>Domain and service scams</strong></td><td>Fake renewal notices for domains, hosting or \"secure DNS\"</td><td>Filtering, sender tagging</td><td>Renewals handled by a named owner only</td></tr>\n<tr><td><strong>Spoofing of your own domain</strong></td><td>Emails that appear to come from your domain</td><td>SPF, DKIM and DMARC at enforcement</td><td>Monitor DMARC reports</td></tr>\n</table></div>\n<h2 id=\"controls-that-cover-several-threats\">Controls That Cover Several Threats</h2>\n<h3>Domain authentication</h3>\n<p>Publish SPF and DKIM records for each domain that sends your email. Once they are in place, change your DMARC policy from monitoring to quarantine or reject, so receiving servers block mail that fakes your exact domain. This protects your clients and suppliers from emails that pretend to come from you.</p>\n<h3>Phishing-resistant MFA</h3>\n<p>Stolen passwords become far less useful when sign-in requires a passkey. See our guide to <a href=\"/blogs/passwordless-authentication-vs-mfa-in-business-security\">passkeys for Microsoft 365</a>.</p>\n<h3>Payment verification</h3>\n<p>Write a simple rule: any new payee or change of bank details is confirmed by phone using a number already on file, never one from the email. This process blocks many invoice fraud attempts.</p>\n<h2 id=\"reporting-and-response\">Reporting &amp; Response</h2>\n<ul class=\"pt\">\n<li>A report button in Outlook that sends suspicious messages to a monitored mailbox.</li>\n<li>A named responder who reviews reports the same day.</li>\n<li>Removal of a confirmed phishing email from all mailboxes, including the reporter's.</li>\n<li>A password reset, session revocation and mailbox rule check for anyone who entered credentials.</li>\n<li>Feedback to the reporter, so people keep reporting.</li>\n</ul>\n<div class=\"note\"><b>If money has moved:</b> contact your bank immediately to try to stop the transfer, then report to the police. Fast action gives the best chance of recovering funds.</div>\n<h2 id=\"who-owns-what\">Who Owns What</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c2\">\n<tr><th scope=\"col\">Area</th><th scope=\"col\">Owner</th></tr>\n<tr><td>Filtering, authentication, MFA</td><td>IT or IT partner</td></tr>\n<tr><td>Payment verification rule</td><td>Finance</td></tr>\n<tr><td>Reporting process and training</td><td>IT with HR</td></tr>\n<tr><td>Incident response</td><td>IT or security provider, escalating to leadership</td></tr>\n</table></div>\n<p>GS IT delivers <a href=\"/email-security\">email security</a> as part of our <a href=\"/cyber-security-solutions-dubai\">cyber security services</a>, with round-the-clock security monitoring on our managed plan.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "What is the most costly email threat for businesses?",
        "answer": "Invoice and payment fraud is often the most costly, because money moves before anyone notices. A phone verification rule for payment changes prevents many cases."
      },
      {
        "question": "What are SPF, DKIM and DMARC?",
        "answer": "SPF, DKIM and DMARC are Domain Name System (DNS) records that tell receiving servers which systems may send email for your domain and how to treat messages that fail the check. Together they stop direct spoofing of your domain, once your DMARC policy is set to quarantine or reject."
      },
      {
        "question": "Does Microsoft 365 include email security?",
        "answer": "It includes baseline filtering. Advanced link and attachment scanning and <a href=\"/microsoft-defender\">impersonation protection</a> depend on your plan or a third-party product. Check which protections your licenses include."
      },
      {
        "question": "What should staff do if they clicked a phishing link?",
        "answer": "Report it immediately so IT can reset the password, revoke sessions and check for suspicious mailbox rules."
      }
    ]
  },
  "toc": [
    {
      "id": "why-email-remains-the-main-entry-point",
      "label": "Why Email Remains the Main Entry Point"
    },
    {
      "id": "threats-and-controls",
      "label": "Threats & Controls"
    },
    {
      "id": "controls-that-cover-several-threats",
      "label": "Controls That Cover Several Threats"
    },
    {
      "id": "reporting-and-response",
      "label": "Reporting & Response"
    },
    {
      "id": "who-owns-what",
      "label": "Who Owns What"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Email Security",
    "text": "Filtering, authentication and response for Microsoft 365 and other mail platforms.",
    "cta": {
      "text": "See email security",
      "href": "/email-security"
    }
  },
  "cta": {
    "heading": "How exposed is your inbox?\nCheck your email defenses.",
    "text": "We will review your filtering, domain authentication and reporting process, and show where the gaps are.",
    "buttons": [
      {
        "text": "Request an email review",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See email security",
        "href": "/email-security",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "passwordless-authentication-vs-mfa-in-business-security",
    "ransomware-in-uae-prepare-for-ai-powered-cyberattacks",
    "voip-security-why-office-calls-are-cyber-targets"
  ]
};
