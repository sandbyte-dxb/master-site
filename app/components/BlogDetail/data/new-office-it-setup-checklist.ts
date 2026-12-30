import type { BlogPostContent } from "../types";

// Blog 01: visible content, converted from the handoff page 01-new-office-it-setup-checklist.html. The SEO is in ../seo/new-office-it-setup-checklist.seo.ts
export const newOfficeItSetupChecklist: BlogPostContent = {
  "slug": "new-office-it-setup-checklist",
  "category": "Managed IT",
  "title": [
    "New Office IT Setup",
    "Checklist for Dubai Businesses"
  ],
  "hero": {
    "src": "/assets/images/blog/new-office-it-setup-checklist/hero.jpg",
    "alt": "Open-plan office with rows of desks, monitors and cable trays along the ceiling",
    "width": 1856,
    "height": 654,
    "position": "50% 50%"
  },
  "card": {
    "src": "/assets/images/blog/new-office-it-setup-checklist/card.jpg",
    "width": 1016,
    "height": 636,
    "alt": "Bright open-plan office with rows of desks and monitors ready for a new office IT setup"
  },
  "listing": {
    "src": "/assets/images/blog/new-office-it-setup-checklist/listing.jpg",
    "width": 493,
    "height": 326
  },
  "dek": "A phased checklist showing what must be ready before your Dubai office opens, who owns each item and which dependencies affect the timeline.",
  "date": "2026-12-11",
  "readTime": "5 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Plan office IT backwards from opening day. Start by ordering internet circuits, since they take the longest to arrive. Then confirm rack positions and get the cables pulled before the ceilings close. Systems should be installed, commissioned and tested before staff move in. Assign a named owner to each task, because delays often come from work that falls between the landlord, the fit-out contractor and IT.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Internet circuits and cabling decisions drive the timeline, while other items can move faster.",
      "Each item needs one named owner across landlord, fit-out contractor, IT partner and your team.",
      "Plan commissioning and testing as a separate phase, finished before moving day.",
      "Handover should include documentation, admin credentials and a support route for opening day."
    ]
  },
  "body": "<h2 class=\"big\" id=\"why-office-it-setups-run-late\">Why Office IT Setups Run Late</h2>\n<p>Office IT setups usually run late because of sequencing and unclear ownership. Common examples include an internet circuit ordered too late, data points placed before desk layouts were final, a rack in a room without cooling and a Wi-Fi survey with no owner.</p>\n<p>Better sequencing and a named owner for each item can avoid all of these. The checklist below is organized by phase, with the usual owner of each item. Adjust the owners to your contract, but do not leave any item without one.</p>\n<div class=\"note\"><b>Rule of thumb:</b> if an item depends on the ceiling, the walls or the landlord, it belongs in phase one or two. Those are the decisions you cannot reverse cheaply once the fit-out moves on.</div>\n<h2 id=\"phase-1-before-the-fit-out-design-is-final\">Phase 1: Before the Fit-Out Design Is Final</h2>\n<div class=\"phase\"><div class=\"when\">Start as soon as the lease is signed</div>\n<h3>Decide what the office must do on day one</h3>\n<ul class=\"pt\">\n<li><strong>Headcount and growth:</strong> seats at opening and expected in 24 months. Owner: your management team.</li>\n<li><strong>Work patterns:</strong> hot desks, fixed desks, meeting rooms by size and the video conferencing needs of each room. Owner: your team, with input from your IT partner.</li>\n<li><strong>Internet circuits:</strong> order the primary circuit and a secondary link from a different path. Confirm the building's telecom entry point and landlord access rules. Owner: your team, with your IT partner raising the technical request.</li>\n<li><strong>Comms room location:</strong> confirm power, cooling, ventilation and access control for the rack before walls are drawn. Owner: fit-out contractor, signed off by IT.</li>\n<li><strong>Systems in scope:</strong> list each system that needs a cable or a network port: workstations, phones, printers, Wi-Fi, CCTV, access control, meeting room AV, signage. Owner: IT partner.</li>\n</ul></div>\n<h2 id=\"phase-2-during-fit-out-before-ceilings-close\">Phase 2: During Fit-Out, Before Ceilings Close</h2>\n<div class=\"phase\"><div class=\"when\">Typically 6 to 10 weeks before opening</div>\n<h3>Lock everything that lives inside walls and ceilings</h3>\n<ul class=\"pt\">\n<li><strong>Structured cabling:</strong> agree data points per desk, per meeting room and per device, cable category, containment routes and labeling scheme, then pull the cables before the ceilings close. Owner: IT partner.</li>\n<li><strong>Wireless survey:</strong> access point positions based on the final layout and wall materials. Owner: IT partner.</li>\n<li><strong>Security systems:</strong> camera and reader positions, plus any approvals your premises need. In Dubai, check whether your activity falls under SIRA requirements. Owner: extra-low voltage (ELV) contractor.</li>\n<li><strong>Meeting room AV:</strong> display sizes, camera and microphone positions, floor boxes and in-wall conduits. Owner: AV integrator.</li>\n<li><strong>Power:</strong> dedicated circuits for the rack, uninterruptible power supply (UPS) sizing and outlets for displays. Access points usually take power from the network switch. Owner: fit-out contractor, specified by IT.</li>\n</ul></div>\n<p>Rework often traces back to decisions missed at this stage. A missing floor box in the boardroom or a data point on the wrong wall costs far more to fix once the ceiling tiles and carpet are in. Walk the site with the fit-out contractor before the ceilings close, using the cabling drawing in hand.</p>\n<h2 id=\"phase-3-installation-and-configuration\">Phase 3: Installation &amp; Configuration</h2>\n<div class=\"phase\"><div class=\"when\">Typically 2 to 6 weeks before opening</div>\n<h3>Build the network and the services that run on it</h3>\n<ul class=\"pt\">\n<li><strong>Cabling terminated, labeled and tested</strong>, with test results recorded for every link. Owner: IT partner.</li>\n<li><strong>Rack build:</strong> firewall, switches, patching and UPS installed and labeled. Owner: IT partner.</li>\n<li><strong>Network setup:</strong> separate networks for staff, guests, voice, CCTV and building systems. Owner: IT partner.</li>\n<li><strong>Identity and email:</strong> user accounts, licenses, multifactor authentication and email migration if you are moving from another office or platform. Owner: IT partner with your HR list.</li>\n<li><strong>Devices:</strong> laptops imaged or enrolled in device management, with security tools and standard applications. Owner: IT partner.</li>\n<li><strong>Backup:</strong> what is backed up, where it goes and who checks it. Owner: IT partner, approved by you.</li>\n<li><strong>Phones and printers:</strong> numbers ported or allocated, handsets and print queues configured. Owner: IT partner, working with your telecom provider.</li>\n<li><strong>CCTV and access control:</strong> cameras, recorders, readers and door hardware installed and configured. Owner: ELV contractor.</li>\n<li><strong>Meeting room AV:</strong> displays, cameras, microphones and room controls installed and configured. Owner: AV integrator.</li>\n</ul></div>\n<h2 id=\"phase-4-commissioning-and-testing\">Phase 4: Commissioning &amp; Testing</h2>\n<div class=\"phase\"><div class=\"when\">Final 1 to 2 weeks before opening</div>\n<h3>Prove each system works before people depend on it</h3>\n<ul class=\"pt\">\n<li>Fail over the internet link and confirm the office stays online.</li>\n<li>Walk the floor with a laptop and phone to confirm Wi-Fi coverage and roaming.</li>\n<li>Run a real video call from each meeting room, with someone remote.</li>\n<li>Restore a test file from backup and confirm it opens.</li>\n<li>Check that CCTV records and that access cards open the right doors for the right people.</li>\n<li>Log in as a standard user and complete a normal day's tasks.</li>\n</ul></div>\n<h2 id=\"phase-5-handover-and-day-one\">Phase 5: Handover &amp; Day One</h2>\n<p>Problems often start at handover, when the installer leaves and nobody inside the business knows where the admin passwords are kept. Ask for the following before you sign off:</p>\n<ul class=\"pt\">\n<li>As-built drawings, cable schedule and test results.</li>\n<li>Network diagram, IP addressing and firewall rules summary.</li>\n<li>Admin credentials stored in a company-owned password vault.</li>\n<li>Warranty and license register with renewal dates.</li>\n<li>A named support route for the first week, with someone on site on opening day.</li>\n</ul>\n<h2 id=\"who-owns-what-a-quick-reference\">Who Owns What: A Quick Reference</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Item</th><th scope=\"col\">Usual owner</th><th scope=\"col\">Depends on</th></tr>\n<tr><td>Internet circuits</td><td>Your team, with IT partner</td><td>Lease, landlord access, telecom provider</td></tr>\n<tr><td>Comms room</td><td>Fit-out contractor</td><td>IT power and cooling specification</td></tr>\n<tr><td>Cabling and Wi-Fi</td><td>IT partner</td><td>Final furniture layout</td></tr>\n<tr><td>CCTV and access control</td><td>ELV contractor</td><td>Layout, approval requirements</td></tr>\n<tr><td>Meeting room AV</td><td>AV integrator</td><td>Floor boxes, conduits, room finishes</td></tr>\n<tr><td>Accounts, devices, backup</td><td>IT partner</td><td>Staff list, licenses</td></tr>\n</table></div>\n<p>When one partner covers IT, ELV and AV together, there are fewer handoffs to manage. GS IT runs <a href=\"/new-office-it-setup-dubai\">new office IT setup in Dubai</a> this way, with cabling, network, security systems and meeting rooms planned as one project. If you are relocating an existing office, the <a href=\"/it-relocation\">office IT relocation</a> service adds an inventory and cutover plan for your current site.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "How early should we start planning office IT?",
        "answer": "Start when you sign the lease. Internet circuits take the longest to arrive, and the comms room location must be settled before the fit-out design is final."
      },
      {
        "question": "Can IT be set up after the fit-out finishes?",
        "answer": "Devices, accounts and software can. <a href=\"/office-cabling\">Cabling</a>, floor boxes, access point positions and rack power cannot be changed cheaply once ceilings and floors are closed."
      },
      {
        "question": "Do we need a second internet line?",
        "answer": "Yes, if the office cannot work without internet, with the second link on a different physical path or provider and failover tested before opening."
      },
      {
        "question": "Does our new office need SIRA approval for CCTV?",
        "answer": "It depends on your activity and premises type. Check SIRA's Preventive Systems Manual for your category before installation. A <a href=\"/sira-approved-cctv-company-dubai\">SIRA-approved contractor</a> can confirm which requirements apply."
      }
    ]
  },
  "toc": [
    {
      "id": "why-office-it-setups-run-late",
      "label": "Why Office IT Setups Run Late"
    },
    {
      "id": "phase-1-before-the-fit-out-design-is-final",
      "label": "Before the Fit-Out Design Is Final"
    },
    {
      "id": "phase-2-during-fit-out-before-ceilings-close",
      "label": "During Fit-Out, Before Ceilings Close"
    },
    {
      "id": "phase-3-installation-and-configuration",
      "label": "Installation & Configuration"
    },
    {
      "id": "phase-4-commissioning-and-testing",
      "label": "Commissioning & Testing"
    },
    {
      "id": "phase-5-handover-and-day-one",
      "label": "Handover & Day One"
    },
    {
      "id": "who-owns-what-a-quick-reference",
      "label": "A Quick Reference"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "New Office IT Setup",
    "text": "One partner for cabling, network, Wi-Fi, security and AV in your new Dubai office.",
    "cta": {
      "text": "See the service",
      "href": "/new-office-it-setup-dubai"
    }
  },
  "cta": {
    "heading": "Opening a new office?\nStart with the dependencies.",
    "text": "Tell us your headcount and move-in date. We will map the critical path and the owner of each item.",
    "buttons": [
      {
        "text": "Plan my office setup",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See the service",
        "href": "/new-office-it-setup-dubai",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "how-structured-data-cabling-works-and-its-importance-to-your-business",
    "helpful-office-relocation-tips-for-a-successful-move",
    "sira-preventive-systems-manual-changes-2025-dubai"
  ]
};
