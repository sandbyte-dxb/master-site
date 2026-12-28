import type { BlogPostContent } from "../types";

// Blog 20: visible content, converted from the handoff page 20-blog-windows-10-security-updates-extended-to-2027.html. The SEO is in ../seo/blog-windows-10-security-updates-extended-to-2027.seo.ts
export const blogWindows10SecurityUpdatesExtendedTo2027: BlogPostContent = {
  "slug": "blog-windows-10-security-updates-extended-to-2027",
  "category": "Cloud & AI",
  "title": [
    "Windows 10 End of Support:",
    "What Businesses Need to Do Now"
  ],
  "hero": {
    "src": "/assets/images/blog/blog-windows-10-security-updates-extended-to-2027/hero.jpg",
    "alt": "Laptop showing the move from Windows 10 to Windows 11",
    "width": 1856,
    "height": 654,
    "position": "88% 50%"
  },
  "card": {
    "src": "/assets/images/blog/blog-windows-10-security-updates-extended-to-2027/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/blog-windows-10-security-updates-extended-to-2027/listing.jpg",
    "width": 493,
    "height": 326
  },
  "dek": "The free extension to 2027 covers personal devices only, so businesses need commercial Extended Security Updates or Windows 11. This guide explains how to plan.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Windows 10 reached end of support on October 14, 2025. Microsoft extended free consumer Extended Security Updates (ESU) for personal devices to October 12, 2027, but that program does not cover business PCs. Businesses pay for commercial ESU per device, with the price doubling each year for up to three years. Use ESU only as a bridge for devices you cannot upgrade yet, and plan Windows 11 for the rest.</p>"
  },
  "leadNote": "<b>Correction to earlier coverage:</b> headlines saying Windows 10 security updates are free until 2027 refer to the consumer program for personal devices. Business devices need commercial ESU or an upgrade.",
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Plan Windows 11 for most devices and use ESU only as a short bridge.",
      "Business PCs are not eligible for the free extension to October 2027, which covers personal devices only.",
      "Commercial ESU costs roughly USD 45 to 60 per device in year one and doubles each year, up to three years. Joining in year two, which started in November 2026, costs roughly USD 135 to 180 per device because year one is charged too.",
      "ESU provides security fixes only: no features, non-security fixes or technical support."
    ]
  },
  "body": "<h2 class=\"big\" id=\"where-things-stand\">Where Things Stand</h2>\n<p>Windows 10 reached end of support on October 14, 2025. Since then, standard editions of Windows 10 get no feature updates, routine bug fixes or technical support. Security updates reach only devices enrolled in Extended Security Updates, while long-term servicing editions follow their own lifecycle.</p>\n<h2 id=\"consumer-esu-and-commercial-esu-are-different\">Consumer ESU &amp; Commercial ESU Are Different</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\"></th><th scope=\"col\">Consumer ESU</th><th scope=\"col\">Commercial ESU</th></tr>\n<tr><td><strong>For</strong></td><td>Personal-use devices</td><td>Organizations, including businesses and schools</td></tr>\n<tr><td><strong>Cost</strong></td><td>Free routes available, such as Windows Backup or Microsoft Rewards, or a one-off paid option</td><td>Roughly USD 45 to 60 per device for year one, doubling each consecutive year</td></tr>\n<tr><td><strong>Ends</strong></td><td>October 12, 2027, after Microsoft extended it in June 2026</td><td>Up to three years from end of support, to October 2028</td></tr>\n<tr><td><strong>Includes</strong></td><td colspan=\"2\">Critical and important security updates only. No new features, non-security fixes or technical support.</td></tr>\n</table></div>\n<p>Commercial ESU is cumulative, so a business that joins in year two must also pay for year one. Year two started in November 2026, so joining now costs roughly USD 135 to 180 per device for both years. These are approximate ranges based on Microsoft's USD list prices, which vary by channel and licensing agreement. The lower end applies to PCs managed through Intune or Windows Autopatch. ESU comes at no additional cost for Windows 10 virtual machines in Windows 365, Azure Virtual Desktop and Azure virtual machines, among other Microsoft-hosted environments. Physical Windows 10 PCs that connect to a Windows 365 Cloud PC can also qualify, with some extra setup.</p>\n<h2 id=\"the-cost-of-waiting\">The Cost of Waiting</h2>\n<p>Based on these ranges, one device on commercial ESU for all three years costs roughly USD 315 to 420. For 50 devices that is roughly USD 16,000 to 21,000 for security updates alone, with no new features or support. For older PCs that cannot run Windows 11, that is a large share of the cost of a replacement, spent on a device you will still have to replace.</p>\n<h2 id=\"windows-11-readiness-plan\">Windows 11 Readiness Plan</h2>\n<div class=\"phase\"><div class=\"when\">Step 1</div><h3>Inventory and classify</h3>\n<ul class=\"pt\">\n<li>List every Windows 10 device with model, age, processor and Trusted Platform Module (TPM) version.</li>\n<li>Mark each as: upgrade in place, replace or keep temporarily on ESU.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when\">Step 2</div><h3>Check applications and peripherals</h3>\n<ul class=\"pt\">\n<li>Test business applications, drivers, printers and specialist devices on Windows 11.</li>\n<li>Identify anything that blocks the upgrade, and contact the vendor.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when\">Step 3</div><h3>Pilot</h3>\n<p>Upgrade a small group from different teams and run it for two weeks before wider rollout.</p></div>\n<div class=\"phase\"><div class=\"when\">Step 4</div><h3>Roll out in waves</h3>\n<p>Upgrade by team or site. Use device management to deploy and track progress, and replace hardware where needed.</p></div>\n<div class=\"phase\"><div class=\"when\">Step 5</div><h3>Bridge the exceptions</h3>\n<p>Buy commercial ESU only for devices that cannot move yet, with a date for each to leave ESU.</p></div>\n<h2 id=\"risks-of-doing-nothing\">Risks of Doing Nothing</h2>\n<ul class=\"pt\">\n<li>Unpatched vulnerabilities on devices that connect to your network and data.</li>\n<li>Software vendors dropping Windows 10 support.</li>\n<li>Questions from auditors, insurers and clients about unsupported systems.</li>\n</ul>\n<p>GS IT plans Windows 11 upgrades and device refreshes, and manages devices through <a href=\"/microsoft-intune\">Microsoft Intune</a>. Annual maintenance contract (AMC) clients can include the upgrade program in their <a href=\"/it-amc-dubai\">IT AMC</a> planning.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Can businesses use the free consumer ESU?",
        "answer": "No. The consumer program covers personal-use devices only, so business devices need commercial ESU."
      },
      {
        "question": "How much does commercial ESU cost?",
        "answer": "Expect roughly USD 45 to 60 per device for year one, with the price doubling each consecutive year for up to three years. Joining late means paying for earlier years too, so joining in year two costs roughly USD 135 to 180 per device."
      },
      {
        "question": "Does ESU include technical support?",
        "answer": "ESU covers critical and important security updates only, with no technical support."
      },
      {
        "question": "What if our PCs cannot run Windows 11?",
        "answer": "Plan to replace them. Use ESU only as a time-limited bridge while replacements are bought and deployed."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://learn.microsoft.com/windows/whats-new/extended-security-updates\" rel=\"nofollow noopener\">Microsoft Learn: Extended Security Updates (ESU) program for Windows 10</a>",
      "<a href=\"https://www.microsoft.com/windows/extended-security-updates\" rel=\"nofollow noopener\">Microsoft: Windows 10 Consumer Extended Security Updates (ends October 12, 2027)</a>",
      "<a href=\"https://www.helpnetsecurity.com/2026/06/26/microsoft-windows-10-free-security-updates-esu-program/\" rel=\"nofollow noopener\">Help Net Security: Microsoft extends consumer Windows 10 ESU to October 2027 (June 2026)</a>",
      "<a href=\"https://www.computerworld.com/article/2081793/heres-how-much-microsoft-will-charge-for-win10-security-updates-once-support-ends.html\" rel=\"nofollow noopener\">Computerworld: commercial ESU pricing</a>"
    ]
  },
  "toc": [
    {
      "id": "where-things-stand",
      "label": "Where Things Stand"
    },
    {
      "id": "consumer-esu-and-commercial-esu-are-different",
      "label": "Consumer ESU & Commercial ESU Are Different"
    },
    {
      "id": "the-cost-of-waiting",
      "label": "The Cost of Waiting"
    },
    {
      "id": "windows-11-readiness-plan",
      "label": "Windows 11 Readiness Plan"
    },
    {
      "id": "risks-of-doing-nothing",
      "label": "Risks of Doing Nothing"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Device Management",
    "text": "Windows 11 upgrades, device refresh planning and Intune management.",
    "cta": {
      "text": "See Intune services",
      "href": "/microsoft-intune"
    }
  },
  "cta": {
    "heading": "Still running Windows 10?\nGet a device-by-device plan.",
    "text": "We will inventory your PCs, check Windows 11 readiness and show which need ESU, an upgrade or replacement.",
    "buttons": [
      {
        "text": "Plan my upgrade",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See Intune services",
        "href": "/microsoft-intune",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "microsoft-csp-grace-period-ends-what-businesses-should-know-before-renewal",
    "why-migrate-to-microsoft-365",
    "ransomware-in-uae-prepare-for-ai-powered-cyberattacks"
  ]
};
