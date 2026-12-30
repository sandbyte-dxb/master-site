import type { BlogPostContent } from "../types";

// Blog 29: visible content, converted from the handoff page 29-helpful-office-relocation-tips-for-a-successful-move.html. The SEO is in ../seo/helpful-office-relocation-tips-for-a-successful-move.seo.ts
export const helpfulOfficeRelocationTipsForASuccessfulMove: BlogPostContent = {
  "slug": "helpful-office-relocation-tips-for-a-successful-move",
  "category": "Managed IT",
  "title": [
    "Office Relocation",
    "IT Cutover Checklist"
  ],
  "hero": {
    "src": "/assets/images/blog/helpful-office-relocation-tips-for-a-successful-move/hero.jpg",
    "alt": "Mover pushing a wrapped server rack on a trolley past office elevators",
    "width": 1856,
    "height": 654,
    "position": "93% 50%"
  },
  "card": {
    "src": "/assets/images/blog/helpful-office-relocation-tips-for-a-successful-move/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/helpful-office-relocation-tips-for-a-successful-move/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Mover wheeling a shrink-wrapped server rack marked fragile through an office lobby"
  },
  "dek": "How to move IT to a new office over a weekend with minimal disruption, covering inventory, lead times, the test plan and rollback.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>An IT move succeeds or fails on preparation. Inventory everything at the current site, order internet at the new site as early as possible and have the new network built and tested before move weekend. Run the move from a written runbook with owners and timings, test every system on Sunday and keep the old site's internet live until the new site completes a full working day.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Order the new internet circuit first; it has the longest lead time.",
      "Build and test the new network before move weekend.",
      "Use a runbook with owners, timings and a test script.",
      "Keep the old site's internet and phone lines live until the new one is proven."
    ]
  },
  "body": "<h2 id=\"8-to-12-weeks-out-inventory-and-lead-times\">10 to 14 Weeks Out: Inventory &amp; Lead Times</h2>\n<ul class=\"pt\">\n<li><strong>Inventory the current site:</strong> servers, network devices, PCs, printers, phones, AV, CCTV and access control, with labels and connections.</li>\n<li><strong>Internet:</strong> order the internet connection and backup link now so staff can work as soon as they move in. Agree building access with the new landlord for the installation.</li>\n<li><strong>Phone numbers:</strong> confirm with your carrier how numbers move.</li>\n<li><strong>Contracts:</strong> check notice periods for the old site's internet and services.</li>\n<li><strong>Decide what moves:</strong> list the equipment to move, replace or retire. Wipe retired devices securely before disposal.</li>\n</ul>\n<h2 id=\"4-to-8-weeks-out-build-the-new-site\">4 to 8 Weeks Out: Build the New Site</h2>\n<ul class=\"pt\">\n<li>Cabling installed and tested to the new layout. See our <a href=\"/blogs/how-structured-data-cabling-works-and-its-importance-to-your-business\">cabling checklist</a>.</li>\n<li>Comms room ready, with power, cooling, a rack and controlled access.</li>\n<li>New switches, firewall and Wi-Fi installed and configured where possible, so moved equipment plugs into a working network.</li>\n<li>Internet live and tested at the new site.</li>\n<li>CCTV, access control and meeting room AV installed at the new site, with any SIRA approval your premises need.</li>\n</ul>\n<h2 id=\"1-to-2-weeks-out-the-runbook\">1 to 2 Weeks Out: The Runbook</h2>\n<p>Write the move runbook. For each task include the owner, start time, expected duration and dependency.</p>\n<ul class=\"pt\">\n<li>Full backup of servers and critical data before shutdown, verified.</li>\n<li>A shutdown order for servers and network equipment, with clear labels for packing.</li>\n<li>Transport plan for servers, with someone accompanying them.</li>\n<li>Power-on order at the new site.</li>\n<li>Staff instructions for packing desks and what to expect on Monday.</li>\n</ul>\n<h2 id=\"move-weekend\">Move Weekend</h2>\n<div class=\"phase\"><div class=\"when solo\">Friday evening</div><p>Run a final backup and shut down systems in order before packing and labeling equipment.</p></div>\n<div class=\"phase\"><div class=\"when solo\">Saturday</div><p>Transport and rack the servers, connect the network and power on in order before patching desks and devices.</p></div>\n<div class=\"phase\"><div class=\"when\">Sunday</div><h3>Test plan</h3>\n<ul class=\"pt\">\n<li>Internet connection and backup link.</li>\n<li>Log in at sample desks in every area.</li>\n<li>Email, shared files and business applications.</li>\n<li>Printers, phones and call routing.</li>\n<li>Wi-Fi coverage and guest network.</li>\n<li>CCTV recording and access control.</li>\n<li>Meeting rooms: a test call in each.</li>\n</ul></div>\n<h2 id=\"rollback\">Rollback</h2>\n<p>Agree what would trigger a rollback, such as the new internet failing or a critical server not starting. Keep the old site's internet and phone lines active until the new site has run for at least a full working day. If a critical system fails, a temporary path such as cloud access or a temporary circuit keeps the business running while it is fixed.</p>\n<h2 id=\"monday-and-after\">Monday &amp; After</h2>\n<ul class=\"pt\">\n<li>Engineers on site from the start of the working day.</li>\n<li>A clear way for staff to report issues.</li>\n<li>Updated network documentation and as-built drawings.</li>\n<li>Cancel old-site services once the move is confirmed.</li>\n</ul>\n<p>If you would like help with the move, GS IT plans and delivers <a href=\"/it-relocation\">IT office moves</a> across Dubai and the UAE. If you are opening a new office, see our <a href=\"/blogs/new-office-it-setup-checklist\">new office IT setup checklist</a>.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "How early should we plan the IT side of a move?",
        "answer": "Start 10 to 14 weeks out. Internet circuits at the new site usually take the longest to deliver."
      },
      {
        "question": "Can we move IT in one weekend?",
        "answer": "Yes, if the <a href=\"/network-solutions\">new network</a> is built and tested in advance and the move follows a written runbook."
      },
      {
        "question": "Should we cancel the old internet before moving?",
        "answer": "No. Keep it live until the new site has run for at least a full working day."
      },
      {
        "question": "What should we test before Monday?",
        "answer": "Test internet, logins, email, files, applications, printers, phones, Wi-Fi, security systems and meeting rooms."
      }
    ]
  },
  "toc": [
    {
      "id": "8-to-12-weeks-out-inventory-and-lead-times",
      "label": "10 to 14 Weeks Out: Inventory & Lead Times"
    },
    {
      "id": "4-to-8-weeks-out-build-the-new-site",
      "label": "4 to 8 Weeks Out: Build the New Site"
    },
    {
      "id": "1-to-2-weeks-out-the-runbook",
      "label": "1 to 2 Weeks Out: The Runbook"
    },
    {
      "id": "move-weekend",
      "label": "Move Weekend"
    },
    {
      "id": "rollback",
      "label": "Rollback"
    },
    {
      "id": "monday-and-after",
      "label": "Monday & After"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "IT Office Moves",
    "text": "Planned IT relocation with inventory, cutover and day-one support.",
    "cta": {
      "text": "See IT office moves",
      "href": "/it-relocation"
    }
  },
  "cta": {
    "heading": "Moving office?\nPlan the IT cutover early.",
    "text": "We will inventory your current site and build a cutover plan with timings and rollback.",
    "buttons": [
      {
        "text": "Plan my office move",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See IT office moves",
        "href": "/it-relocation",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "new-office-it-setup-checklist",
    "how-structured-data-cabling-works-and-its-importance-to-your-business",
    "reduce-it-effort-with-centralized-data-backup"
  ]
};
