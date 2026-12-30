import type { BlogPostContent } from "../types";

// Blog 14: visible content, converted from the handoff page 14-how-structured-data-cabling-works-and-its-importance-to-your-business.html. The SEO is in ../seo/how-structured-data-cabling-works-and-its-importance-to-your-business.seo.ts
export const howStructuredDataCablingWorksAndItsImportanceToYourBusiness: BlogPostContent = {
  "slug": "how-structured-data-cabling-works-and-its-importance-to-your-business",
  "category": "IT Infrastructure",
  "title": [
    "Structured Cabling Checklist",
    "for Office Fit-Outs"
  ],
  "hero": {
    "src": "/assets/images/blog/how-structured-data-cabling-works-and-its-importance-to-your-business/hero.webp",
    "alt": "Technician checking network cables in a crowded rack",
    "width": 1856,
    "height": 654,
    "position": "55% 50%"
  },
  "card": {
    "src": "/assets/images/blog/how-structured-data-cabling-works-and-its-importance-to-your-business/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/how-structured-data-cabling-works-and-its-importance-to-your-business/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Technician in safety glasses testing network cables at a patch panel"
  },
  "dek": "What IT and fit-out teams should decide, check and receive at each stage of an office cabling project.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Fix the cabling design early, so the cables can be pulled before the ceilings close. Base data points on the final furniture layout, pick a cable category with headroom for the next ten years and plan containment and rack space with the fit-out contractor. Label both ends of each link to an agreed scheme. Test each link with a certified tester, and do not sign off until you have the test results, as-built drawings and cable schedule.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Cabling decisions are cheap on paper and expensive after ceilings close.",
      "Plan data points from the final furniture and device layout.",
      "Label both ends of each link and keep the scheme consistent.",
      "Certified test results and as-built drawings are part of the deliverable."
    ]
  },
  "body": "<h2 class=\"big\" id=\"why-cabling-deserves-early-attention\">Why Cabling Deserves Early Attention</h2>\n<p>Cabling stays behind walls and ceilings for ten years or more and carries the connections for phones, access points, cameras and meeting rooms. Changing it after the fit-out means opening ceilings and disturbing a working office, so it costs far less to get right the first time.</p>\n<h2 id=\"1-floor-plan-and-data-points\">1. Floor Plan &amp; Data Points</h2>\n<ul class=\"pt\">\n<li>Work from the final furniture layout.</li>\n<li>Count points per desk, including spares for growth.</li>\n<li>Add points for printers, access points, cameras, access control readers, displays, room panels and building systems.</li>\n<li>Plan meeting room floor boxes and wall points from the AV design.</li>\n<li>Mark access point positions from a wireless survey.</li>\n</ul>\n<h2 id=\"2-cable-choice\">2. Cable Choice</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Use</th><th scope=\"col\">Typical choice</th><th scope=\"col\">Why</th></tr>\n<tr><td>Desks and general use</td><td>Category 6 or 6A copper</td><td>Supports gigabit to desks; 6A adds headroom for higher speeds</td></tr>\n<tr><td>Wi-Fi access points</td><td>Category 6A copper</td><td>Supports multi-gigabit access points and power over Ethernet</td></tr>\n<tr><td>Between floors or comms rooms</td><td>Fiber backbone</td><td>Longer distances and higher capacity</td></tr>\n<tr><td>Security systems</td><td>As specified by the extra-low voltage (ELV) design</td><td>May need a separate network; SIRA sites require one</td></tr>\n</table></div>\n<p>For new installations, choose the higher category, such as Cat 6A, so the cabling supports the next ten years of devices. Most of the installation cost comes from labor, containment and testing, so the better cable adds little to the total over its life.</p>\n<h2 id=\"3-containment-and-routes\">3. Containment &amp; Routes</h2>\n<ul class=\"pt\">\n<li>Agree cable tray, trunking and conduit routes with the fit-out contractor.</li>\n<li>Keep data cabling separated from power cabling, as the ANSI/TIA-569 pathways standard and UAE telecom operators' in-building design guidelines require.</li>\n<li>Allow capacity in containment for future additions.</li>\n<li>Plan fire-stopping where cables pass through fire-rated walls and floors.</li>\n</ul>\n<h2 id=\"4-comms-room-and-racks\">4. Comms Room &amp; Racks</h2>\n<ul class=\"pt\">\n<li>Rack space for patch panels, switches, firewall, uninterruptible power supply (UPS) and growth.</li>\n<li>Cooling and ventilation suited to the equipment load.</li>\n<li>Dedicated power circuits and earthing.</li>\n<li>Controlled access to the room.</li>\n<li>Cable management that keeps patching tidy and traceable.</li>\n</ul>\n<h2 id=\"5-labeling\">5. Labeling</h2>\n<p>Agree a labeling scheme before installation. A good scheme identifies the floor, rack, panel and port, and appears at both ends of every link: the outlet and the patch panel. Labels should be identical to those on the drawings. Without matching labels, technicians have to trace cables manually whenever a desk moves or a fault occurs.</p>\n<h2 id=\"6-testing\">6. Testing</h2>\n<ul class=\"pt\">\n<li>Each link tested with a certified cable tester against the specified category.</li>\n<li>Results saved per link, with pass or fail.</li>\n<li>Failed links fixed and retested before handover.</li>\n<li>Fiber links tested for loss.</li>\n</ul>\n<h2 id=\"7-handover-pack\">7. Handover Pack</h2>\n<p>Do not sign off without:</p>\n<ul class=\"pt\">\n<li>As-built drawings showing all outlets and their labels.</li>\n<li>A cable schedule matching outlets to patch panel ports.</li>\n<li>Full test results.</li>\n<li>Rack elevation drawings.</li>\n<li>Warranty documents for the installed system.</li>\n</ul>\n<h2 id=\"common-mistakes\">Common Mistakes</h2>\n<ul class=\"pt\">\n<li>Designing points before desk layouts are final.</li>\n<li>No points for ceiling-mounted access points and cameras.</li>\n<li>Comms room without proper cooling.</li>\n<li>Labels that do not match drawings.</li>\n<li>Accepting a \"tested\" statement without the results.</li>\n</ul>\n<p>GS IT installs <a href=\"/office-cabling\">office cabling</a> to ANSI/TIA-568 standards, certified with Fluke testers and fully documented at handover. If cabling is part of a wider move, see our <a href=\"/blogs/new-office-it-setup-checklist\">new office IT setup checklist</a> or the <a href=\"/new-office-it-setup-dubai\">new office IT setup</a> service.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Should we install Cat 6 or Cat 6A?",
        "answer": "Cat 6 suits most desk connections today. Cat 6A adds headroom for faster speeds and is the safer choice for <a href=\"/wifi-cabling\">Wi-Fi access points</a> and longer-lived installations."
      },
      {
        "question": "How many data points does each desk need?",
        "answer": "Most desks need two data points, plus spares. Count separately for phones, printers, displays and any device at the desk that needs a wired connection."
      },
      {
        "question": "What should cable testing prove?",
        "answer": "Testing should prove that each link meets the performance of the specified category. Ask for saved results from a certified tester. Keep these results with the as-built drawings for future moves and faults."
      },
      {
        "question": "Who should own the cabling design, IT or the fit-out contractor?",
        "answer": "IT or the IT partner should own the design, with the fit-out contractor coordinating containment, power and ceilings around it."
      }
    ]
  },
  "toc": [
    {
      "id": "why-cabling-deserves-early-attention",
      "label": "Why Cabling Deserves Early Attention"
    },
    {
      "id": "1-floor-plan-and-data-points",
      "label": "Floor Plan & Data Points"
    },
    {
      "id": "2-cable-choice",
      "label": "Cable Choice"
    },
    {
      "id": "3-containment-and-routes",
      "label": "Containment & Routes"
    },
    {
      "id": "4-comms-room-and-racks",
      "label": "Comms Room & Racks"
    },
    {
      "id": "5-labeling",
      "label": "Labeling"
    },
    {
      "id": "6-testing",
      "label": "Testing"
    },
    {
      "id": "7-handover-pack",
      "label": "Handover Pack"
    },
    {
      "id": "common-mistakes",
      "label": "Common Mistakes"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Office Cabling",
    "text": "Structured cabling installed to ANSI/TIA-568 standards and certified with Fluke testers.",
    "cta": {
      "text": "See office cabling",
      "href": "/office-cabling"
    }
  },
  "cta": {
    "heading": "Fit-out starting soon?\nGet the cabling design right first.",
    "text": "Tell us your floor area, desk count and fit-out dates. We will propose data point positions, containment and rack layout before the ceilings close.",
    "buttons": [
      {
        "text": "Request a cabling design",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See office cabling",
        "href": "/office-cabling",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "new-office-it-setup-checklist",
    "helpful-office-relocation-tips-for-a-successful-move",
    "smart-boardroom-solutions-dubai-vs-traditional-meeting-room"
  ]
};
