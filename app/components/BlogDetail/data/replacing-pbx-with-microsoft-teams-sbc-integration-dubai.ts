import type { BlogPostContent } from "../types";

// Blog 08: visible content, converted from the handoff page 08-replacing-pbx-with-microsoft-teams-sbc-integration-dubai.html. The SEO is in ../seo/replacing-pbx-with-microsoft-teams-sbc-integration-dubai.seo.ts
export const replacingPbxWithMicrosoftTeamsSbcIntegrationDubai: BlogPostContent = {
  "slug": "replacing-pbx-with-microsoft-teams-sbc-integration-dubai",
  "category": "IT Infrastructure",
  "title": [
    "Replacing an Office PBX with",
    "Microsoft Teams Phone in the UAE"
  ],
  "hero": {
    "src": "/assets/images/blog/replacing-pbx-with-microsoft-teams-sbc-integration-dubai/hero.jpg",
    "alt": "Office worker with a headset using a calling app, with the Dubai skyline behind",
    "width": 1856,
    "height": 654,
    "position": "96% 50%"
  },
  "card": {
    "src": "/assets/images/blog/replacing-pbx-with-microsoft-teams-sbc-integration-dubai/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/replacing-pbx-with-microsoft-teams-sbc-integration-dubai/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Person with a headset using Microsoft Teams Phone on a desktop monitor with the Dubai skyline behind"
  },
  "dek": "A comparison of Teams Phone with Direct Routing, a hosted private branch exchange (PBX) and your current phone system, with a migration plan that keeps your numbers and calls running.",
  "date": "2026-12-29",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>In the UAE, Teams Phone typically connects to the public phone network through Direct Routing: a certified session border controller links Teams to a licensed UAE operator. It suits businesses that already work in Microsoft 365 and want calling inside Teams. A hosted PBX suits teams that want a separate phone system without on-site hardware. Keeping the current PBX makes sense if it is supported and meets your needs. If you move to a new system, plan number retention, a pilot group, a cutover window and a rollback path.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "UAE Teams calling to the phone network typically runs through Direct Routing with a licensed operator.",
      "Choose the option that matches how staff make and take calls.",
      "Confirm number retention with your carrier before committing.",
      "Pilot with one team, cut over in a quiet window and keep a rollback route."
    ]
  },
  "body": "<h2 class=\"big\" id=\"the-three-paths\">The Three Paths</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c4\">\n<tr><th scope=\"col\">Option</th><th scope=\"col\">How it works</th><th scope=\"col\">Best fit</th><th scope=\"col\">Watch for</th></tr>\n<tr><td><strong>Teams Phone with Direct Routing</strong></td><td>Teams handles calling. A certified session border controller (SBC) connects it to a UAE operator's Session Initiation Protocol (SIP) trunk.</td><td>Teams-first businesses with hybrid or mobile staff.</td><td>Teams Phone licenses, SBC hosting and management, carrier setup.</td></tr>\n<tr><td><strong>Hosted PBX</strong></td><td>A provider runs the phone system in the cloud, and staff use desk phones or apps.</td><td>Businesses that want a dedicated phone system without on-site hardware.</td><td>A second app for staff, integration with Teams if needed.</td></tr>\n<tr><td><strong>Keep the existing PBX</strong></td><td>Your current system stays, perhaps with updates or SIP trunks.</td><td>Supported systems that meet current needs, or heavy reception and contact center use.</td><td>End of vendor support, hardware age, remote working limits.</td></tr>\n</table></div>\n<h2 id=\"how-teams-phone-connects-in-the-uae\">How Teams Phone Connects in the UAE</h2>\n<p>Microsoft offers several ways to connect Teams to the public phone network: Calling Plans, Operator Connect and Direct Routing. Microsoft Calling Plans are not available for UAE numbers, and Operator Connect works only where a participating operator offers it, so UAE business deployments typically use Direct Routing through a licensed operator. Ask Etisalat or du whether Operator Connect is available for your numbers.</p>\n<p>With Direct Routing, a certified SBC connects Teams to the operator. The SBC can be a hardware appliance, a virtual machine or a service hosted by a provider. UAE voice services are provided through the licensed operators, Etisalat (known as e&amp; until October 2026) and du, and Etisalat offers a Microsoft Teams Direct Routing service for businesses.</p>\n<div class=\"note\"><b>Regulatory note:</b> voice over IP in the UAE is regulated by the National Telecommunications Authority (formerly the TDRA), and public calling must run through licensed operators. Design the solution with your operator involved from the start.</div>\n<h2 id=\"how-to-decide\">How to Decide</h2>\n<ul class=\"pt\">\n<li><strong>Where do people work?</strong> If staff move between office, home and client sites, calling inside Teams removes the desk phone dependency.</li>\n<li><strong>Does your business already use Microsoft 365?</strong> If chat, meetings and files are in Teams, adding calling keeps one tool.</li>\n<li><strong>How complex are your call flows?</strong> Reception consoles, hunt groups, call recording and contact center features need checking against each option.</li>\n<li><strong>What is the state of your current PBX?</strong> A supported system with years of life left may not need replacing yet.</li>\n</ul>\n<h2 id=\"planning-the-move\">Planning the Move</h2>\n<div class=\"phase\"><div class=\"when\">Discovery</div><h3>Document what you have</h3>\n<ul class=\"pt\">\n<li>Every number: direct lines, main lines, fax, elevator emergency phones and building alarm lines.</li>\n<li>Call flows: auto attendants, hunt groups, out-of-hours routing, voicemail.</li>\n<li>Devices: desk phones, conference phones, reception consoles, analog devices.</li>\n<li>Integrations: call recording, customer relationship management (CRM), contact center.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when\">Design</div><h3>Agree numbers and routing</h3>\n<ul class=\"pt\">\n<li>Confirm with your carrier which numbers can move to the new service and how.</li>\n<li>Decide SBC hosting: on premises, virtual or provider hosted, with redundancy.</li>\n<li>Plan licenses: Teams Phone for each calling user, plus resource accounts for auto attendants and call queues.</li>\n<li>Plan for lines that cannot move to Teams, such as elevator emergency phones and building alarm lines.</li>\n</ul></div>\n<div class=\"phase\"><div class=\"when\">Pilot</div><h3>Prove it with one team</h3>\n<p>Move a small group for two weeks. Test inbound and outbound calls, transfers, voicemail, mobile app calling and call quality from home and office.</p></div>\n<div class=\"phase\"><div class=\"when\">Cutover</div><h3>Switch in a quiet window</h3>\n<p>Schedule number changes outside business hours. Have engineers on call, a test script for each number and staff instructions ready for the next morning.</p></div>\n<div class=\"phase\"><div class=\"when\">Rollback</div><h3>Keep a way back</h3>\n<p>Keep the old system available until all numbers are confirmed on the new service. Agree with your carrier how routing would revert if a problem appears.</p></div>\n<h2 id=\"after-go-live\">After Go-Live</h2>\n<p>Monitor call quality, review call queue reports in the first month and collect staff feedback. Most fixes in this period are small changes to how calls are routed.</p>\n<p>GS IT plans and runs Teams Phone migrations as part of our <a href=\"/microsoft-365\">Microsoft 365 services</a>, and supports <a href=\"/call-center-solutions\">call center</a> and IP telephony systems where a dedicated platform fits better.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Can we keep our existing phone numbers on Teams?",
        "answer": "In most cases, yes, through <a href=\"/microsoft-teams-direct-routing-dubai\">Direct Routing</a> with your operator. Confirm with your carrier which numbers can move and how before you commit."
      },
      {
        "question": "Do we need hardware for Teams Phone?",
        "answer": "You need an SBC, which a provider can host, and staff can use the Teams app, headsets or Teams-certified desk phones."
      },
      {
        "question": "Are Microsoft Calling Plans available in the UAE?",
        "answer": "No. UAE deployments typically connect Teams to the phone network through Direct Routing with a licensed operator."
      },
      {
        "question": "What happens to elevator emergency phones and building alarm lines?",
        "answer": "These often stay on analog or dedicated lines. Identify them during discovery so they are not disconnected. Your provider can confirm the right connection for each one."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://learn.microsoft.com/microsoftteams/pstn-connectivity\" rel=\"nofollow noopener\">Microsoft Learn: PSTN connectivity options for Teams Phone</a>",
      "<a href=\"https://learn.microsoft.com/en-us/microsoftteams/country-and-region-availability-for-audio-conferencing-and-calling-plans/availability-in-the-united-arab-emirates-uae\" rel=\"nofollow noopener\">Microsoft Learn: availability in the United Arab Emirates</a>",
      "<a href=\"https://www.etisalat.ae/content/dam/etisalat/business-docs/enterprise-and-government/business-brochures/microsoft-direct-routing-brochure.pdf\" rel=\"nofollow noopener\">Etisalat: Microsoft Teams Direct Routing brochure</a>",
      "<a href=\"https://www.wam.ae/en/article/c3ojt41-uae-government-issues-federal-decree-law-amending\" rel=\"nofollow noopener\">Emirates News Agency (WAM): decree-law renaming the TDRA as the National Telecommunications Authority (December 10, 2026)</a>"
    ]
  },
  "toc": [
    {
      "id": "the-three-paths",
      "label": "The Three Paths"
    },
    {
      "id": "how-teams-phone-connects-in-the-uae",
      "label": "How Teams Phone Connects in the UAE"
    },
    {
      "id": "how-to-decide",
      "label": "How to Decide"
    },
    {
      "id": "planning-the-move",
      "label": "Planning the Move"
    },
    {
      "id": "after-go-live",
      "label": "After Go-Live"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Microsoft 365 & Teams",
    "text": "Teams Phone design, Direct Routing and migration from GS IT, a Microsoft Solutions Partner.",
    "cta": {
      "text": "See Microsoft 365",
      "href": "/microsoft-365"
    }
  },
  "cta": {
    "heading": "Reviewing your phone system?\nCompare the three paths first.",
    "text": "Tell us your user count, numbers and call flows. We will compare Teams Phone, hosted PBX and keeping your system.",
    "buttons": [
      {
        "text": "Compare my options",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See Microsoft 365",
        "href": "/microsoft-365",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "voip-security-why-office-calls-are-cyber-targets",
    "why-migrate-to-microsoft-365",
    "ai-in-video-conferencing-2027"
  ]
};
