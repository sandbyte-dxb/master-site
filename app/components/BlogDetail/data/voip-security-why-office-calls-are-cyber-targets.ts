import type { BlogPostContent } from "../types";

// Blog 22: visible content, converted from the handoff page 22-voip-security-why-office-calls-are-cyber-targets.html. The SEO is in ../seo/voip-security-why-office-calls-are-cyber-targets.seo.ts
export const voipSecurityWhyOfficeCallsAreCyberTargets: BlogPostContent = {
  "slug": "voip-security-why-office-calls-are-cyber-targets",
  "category": "Cybersecurity",
  "title": [
    "VoIP Security for",
    "Office Phone Systems"
  ],
  "hero": {
    "src": "/assets/images/blog/voip-security-why-office-calls-are-cyber-targets/hero.jpg",
    "alt": "Office worker with a desk phone and a laptop showing a protected call connection",
    "width": 1856,
    "height": 654,
    "position": "97% 50%"
  },
  "card": {
    "src": "/assets/images/blog/voip-security-why-office-calls-are-cyber-targets/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/voip-security-why-office-calls-are-cyber-targets/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Person working on a laptop showing a shield icon protecting a call between two users"
  },
  "dek": "The controls that protect IP phone systems from toll fraud, eavesdropping and disruption, and what to do if fraud happens.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Office Voice over Internet Protocol (VoIP) systems are attacked mainly for toll fraud, where criminals use your system to make expensive international calls. Protect them with five controls: keep the private branch exchange (PBX) and phones patched, separate voice traffic from the data network, lock down admin and extension access, monitor call patterns and agree a response plan with your carrier. Attackers often strike out of hours, so alerts must reach someone at night and on weekends.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Toll fraud is one of the most costly threats to VoIP systems, because your business pays for the calls.",
      "Patch the PBX, gateways and phones like any other server.",
      "Put voice on its own network segment and restrict remote access.",
      "Set call limits and alerts with your carrier, especially out of hours."
    ]
  },
  "body": "<h2 class=\"big\" id=\"what-attackers-want-from-a-phone-system\">What Attackers Want from a Phone System</h2>\n<ul class=\"pt\">\n<li><strong>Toll fraud:</strong> using your lines to call premium-rate or international numbers, often over a weekend.</li>\n<li><strong>Eavesdropping:</strong> intercepting unencrypted calls on the network.</li>\n<li><strong>Disruption:</strong> flooding the system so calls cannot connect.</li>\n<li><strong>A foothold:</strong> an unpatched PBX on the network can be a route to other systems.</li>\n</ul>\n<h2 id=\"1-patch-and-maintain\">1. Patch &amp; Maintain</h2>\n<ul class=\"pt\">\n<li>Keep PBX software, session border controllers, gateways and phone firmware up to date.</li>\n<li>Replace systems that no longer receive security updates.</li>\n<li>Remove unused extensions, trunks and features.</li>\n</ul>\n<h2 id=\"2-separate-voice-from-data\">2. Separate Voice from Data</h2>\n<ul class=\"pt\">\n<li>Put phones and the PBX on a dedicated voice virtual local area network (VLAN).</li>\n<li>Restrict traffic between voice and data segments to what is needed.</li>\n<li>Never expose the PBX admin interface or Session Initiation Protocol (SIP) services directly to the internet. Use a firewall or session border controller and virtual private network (VPN) for remote admin.</li>\n</ul>\n<h2 id=\"3-control-access\">3. Control Access</h2>\n<ul class=\"pt\">\n<li>Change default passwords on the PBX, phones and voicemail.</li>\n<li>Use strong, unique SIP credentials for each extension.</li>\n<li>Protect admin accounts with multifactor authentication (MFA) where supported.</li>\n<li>Block international and premium-rate dialing for extensions that do not need it.</li>\n<li>Restrict voicemail features that allow calls out of the system.</li>\n</ul>\n<h2 id=\"4-monitor\">4. Monitor</h2>\n<ul class=\"pt\">\n<li>Alerts for unusual call volumes, destinations or out-of-hours calling.</li>\n<li>Regular review of call records for unexpected international calls.</li>\n<li>Logging of admin logins and configuration changes.</li>\n<li>Alerts that reach a person at night and on weekends, when fraud often happens.</li>\n</ul>\n<h2 id=\"5-fraud-response-plan\">5. Fraud Response Plan</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Step</th><th scope=\"col\">Action</th><th scope=\"col\">Owner</th></tr>\n<tr><td>1</td><td>Block outbound international calling at the PBX or with the carrier</td><td>IT</td></tr>\n<tr><td>2</td><td>Call the carrier to report fraud and request a stop on the trunk</td><td>IT or finance</td></tr>\n<tr><td>3</td><td>Change all admin and SIP credentials</td><td>IT</td></tr>\n<tr><td>4</td><td>Preserve call records and logs for investigation</td><td>IT</td></tr>\n<tr><td>5</td><td>Find and close the entry point before reopening calling</td><td>IT or security partner</td></tr>\n</table></div>\n<p>Agree spending limits and fraud alerts with your carrier in advance. Ask what they monitor and how quickly they can suspend a trunk.</p>\n<h2 id=\"cloud-calling-changes-some-of-this\">Cloud Calling Changes Some of This</h2>\n<p>With Teams Phone or a hosted PBX, the provider handles much of the platform patching. You still own user accounts, MFA, calling permissions and monitoring. If you host your own session border controller for Direct Routing, you also have to patch it. See our guide to <a href=\"/blogs/replacing-pbx-with-microsoft-teams-sbc-integration-dubai\">replacing a PBX with Teams Phone</a>.</p>\n<p>GS IT secures voice and data networks through <a href=\"/next-generation-firewall\">next-generation firewalls</a>, network segmentation and round-the-clock security monitoring on our managed plan.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "What is toll fraud?",
        "answer": "Criminals gain access to your phone system and use it to make expensive international or premium-rate calls, often out of hours. Your business pays the resulting bill."
      },
      {
        "question": "Should our PBX be reachable from the internet?",
        "answer": "It should not be reachable directly. Put SIP services behind a firewall or session border controller and use <a href=\"/secure-remote-access-dubai\">VPN</a> for remote administration."
      },
      {
        "question": "Do cloud phone systems remove the risk?",
        "answer": "They shift platform patching to the provider, but you still own account security, calling permissions and monitoring."
      },
      {
        "question": "What should we do if we suspect toll fraud?",
        "answer": "Block international calling, call your carrier immediately, change credentials, preserve logs and close the entry point before restoring calling."
      }
    ]
  },
  "toc": [
    {
      "id": "what-attackers-want-from-a-phone-system",
      "label": "What Attackers Want from a Phone System"
    },
    {
      "id": "1-patch-and-maintain",
      "label": "Patch & Maintain"
    },
    {
      "id": "2-separate-voice-from-data",
      "label": "Separate Voice from Data"
    },
    {
      "id": "3-control-access",
      "label": "Control Access"
    },
    {
      "id": "4-monitor",
      "label": "Monitor"
    },
    {
      "id": "5-fraud-response-plan",
      "label": "Fraud Response Plan"
    },
    {
      "id": "cloud-calling-changes-some-of-this",
      "label": "Cloud Calling Changes Some of This"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Cyber Security Services",
    "text": "Firewall, segmentation and monitoring that cover voice as well as data.",
    "cta": {
      "text": "See cyber security",
      "href": "/cyber-security-solutions-dubai"
    }
  },
  "cta": {
    "heading": "Is your phone system exposed?\nReview it before fraud occurs.",
    "text": "We will review your PBX access, network separation and call monitoring.",
    "buttons": [
      {
        "text": "Request a VoIP review",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See cyber security",
        "href": "/cyber-security-solutions-dubai",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "replacing-pbx-with-microsoft-teams-sbc-integration-dubai",
    "ai-driven-next-generation-firewalls",
    "top-7-email-threats-in-uae"
  ]
};
