import type { BlogPostContent } from "../types";

// Blog 18: visible content, converted from the handoff page 18-it-amc-dubai-cut-costs-prevent-downtime.html. The SEO is in ../seo/it-amc-dubai-cut-costs-prevent-downtime.seo.ts
export const itAmcDubaiCutCostsPreventDowntime: BlogPostContent = {
  "slug": "it-amc-dubai-cut-costs-prevent-downtime",
  "category": "Managed IT",
  "title": [
    "How to Evaluate the",
    "Cost & Value of an IT AMC in 2027"
  ],
  "hero": {
    "src": "/assets/images/blog/it-amc-dubai-cut-costs-prevent-downtime/hero.jpg",
    "alt": "Person using a calculator beside printed charts",
    "width": 1856,
    "height": 654,
    "position": "94% 50%"
  },
  "card": {
    "src": "/assets/images/blog/it-amc-dubai-cut-costs-prevent-downtime/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/it-amc-dubai-cut-costs-prevent-downtime/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Hands using a calculator over printed cost charts beside server equipment"
  },
  "dek": "An illustrative calculation, with every assumption visible, for comparing an annual maintenance contract (AMC) with what IT problems cost you today.",
  "date": "2026-12-29",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>An AMC is good value when its fee, the excluded work you still pay for and the downtime that remains add up to less than IT problems cost you today. To find today's cost, add your current support spend to the cost of downtime, including lost staff time and missed work. When reviewing quotes, check that each covers the same scope and exclusions before looking at the fee.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Count downtime in staff hours and lost work as well as repair invoices.",
      "The real AMC cost is the fee, the exclusions you will still pay for and the downtime that remains.",
      "Normalize quotes to the same scope before comparing price.",
      "Use your own figures; the example here is illustrative."
    ]
  },
  "body": "<h2 class=\"big\" id=\"what-you-are-comparing\">What You Are Comparing</h2>\n<p>This guide answers an economic question: does an AMC cost less than the problems it prevents and the support it replaces? If you are still choosing between support models, start with our <a href=\"/it-amc-dubai\">IT AMC page</a>.</p>\n<p>The comparison has two sides:</p>\n<ul class=\"pt\">\n<li><strong>Today's cost:</strong> what you spend on support now, plus what downtime costs you.</li>\n<li><strong>AMC cost:</strong> the contract fee, plus anything excluded that you will still pay for, plus the downtime you would still expect.</li>\n</ul>\n<h2 id=\"step-1-estimate-your-cost-of-downtime\">Step 1: Estimate Your Cost of Downtime</h2>\n<p><strong>Downtime cost per hour</strong> = (people affected × loaded hourly cost) + revenue or output lost per hour</p>\n<p>Loaded hourly cost means salary plus benefits and overheads, divided by working hours. If a server outage stops 20 people, the cost is 20 hours of their time for every hour it lasts, plus any sales, production or client work that cannot happen.</p>\n<h2 id=\"step-2-an-illustrative-calculation\">Step 2: An Illustrative Calculation</h2>\n<p>All figures below are illustrative assumptions in AED, so replace each value with your own.</p>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c2\">\n<tr><th scope=\"col\">Input</th><th scope=\"col\">Assumed value</th></tr>\n<tr><td>Staff affected by a typical incident</td><td>15</td></tr>\n<tr><td>Loaded hourly cost per person</td><td>AED 120</td></tr>\n<tr><td>Lost output per hour, beyond staff time</td><td>AED 1,000</td></tr>\n<tr><td>Incidents per year causing downtime</td><td>8</td></tr>\n<tr><td>Average downtime per incident today</td><td>4 hours</td></tr>\n<tr><td>Current on-demand support spend per year</td><td>AED 30,000</td></tr>\n</table></div>\n<p><strong>Downtime cost per hour</strong> = (15 × 120) + 1,000 = AED 2,800</p>\n<p><strong>Annual downtime</strong> = 8 incidents × 4 hours = 32 hours</p>\n<p><strong>Annual downtime cost</strong> = 32 × 2,800 = AED 89,600</p>\n<p><strong>Today's total</strong> = 89,600 + 30,000 support = AED 119,600</p>\n<h3>With an AMC, under stated assumptions</h3>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c2\">\n<tr><th scope=\"col\">Assumption</th><th scope=\"col\">Value</th></tr>\n<tr><td>Incidents per year, with preventive maintenance</td><td>5</td></tr>\n<tr><td>Average downtime per incident, with faster response</td><td>2 hours</td></tr>\n<tr><td>Excluded costs still paid per year</td><td>AED 8,000</td></tr>\n</table></div>\n<p><strong>Annual downtime</strong> = 5 × 2 = 10 hours, costing 10 × 2,800 = AED 28,000</p>\n<p><strong>With half that improvement</strong> = 6.5 incidents × 3 hours = 19.5 hours, costing 19.5 × 2,800 = AED 54,600</p>\n<p><strong>Break-even AMC fee</strong> = today's total − remaining downtime − excluded costs = AED 57,000 to 83,600 a year</p>\n<p>In this example, current support and downtime cost AED 119,600 a year. An AMC fee below the lower end of the break-even range saves money even if only half the improvement happens. A fee near the top saves money only if all of it does. The range comes from these example figures and is not a price guide. These savings depend on the assumed drop in incidents and downtime, so ask your provider for evidence such as references or reports from similar clients.</p>\n<div class=\"note\"><b>Sensitivity check:</b> run both cases with your own figures. If the quoted fee is below the lower end of your range, the decision holds up.</div>\n<h2 id=\"step-3-compare-exclusions\">Step 3: Compare Exclusions</h2>\n<p>Two AMCs with the same fee can have very different real costs. List what each excludes and estimate what you would pay:</p>\n<ul class=\"pt\">\n<li>Parts and hardware replacement.</li>\n<li>Out-of-hours and weekend work.</li>\n<li>Onsite visits beyond an included number.</li>\n<li>New user setup and office moves.</li>\n<li>Project work and upgrades.</li>\n<li>Devices not on the covered list.</li>\n</ul>\n<h2 id=\"step-4-normalize-the-quotes\">Step 4: Normalize the Quotes</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Line</th><th scope=\"col\">Quote A</th><th scope=\"col\">Quote B</th></tr>\n<tr><td>Annual fee</td><td>Fee A</td><td>Fee B</td></tr>\n<tr><td>+ Estimated excluded costs</td><td>Your estimate</td><td>Your estimate</td></tr>\n<tr><td>+ Expected downtime cost under its service level agreement (SLA)</td><td>Your estimate</td><td>Your estimate</td></tr>\n<tr><td><strong>= Comparable annual cost</strong></td><td><strong>Total A</strong></td><td><strong>Total B</strong></td></tr>\n</table></div>\n<p>A higher fee with fewer exclusions and stronger response commitments often comes out lower on this line.</p>\n<h2 id=\"value-beyond-the-calculation\">Value Beyond the Calculation</h2>\n<p>Some benefits are harder to price. An AMC may also give you an up-to-date asset register, documented systems and patching records for auditors and insurers, with one partner accountable for your whole technology setup. Note them next to the numbers, but let the numbers carry the decision.</p>\n<p>A GS IT <a href=\"/it-amc-dubai\">AMC</a> sets out scope and exclusions in writing, and AMC clients get a 0–10 minute remote response on all priorities. For wider coverage, see <a href=\"/managed-it-services-dubai\">managed IT services</a>.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "How do we calculate the cost of IT downtime?",
        "answer": "Multiply the people affected by their loaded hourly cost and add any revenue or output lost per hour. Multiply the result by the hours of downtime per year."
      },
      {
        "question": "Why compare exclusions as well as fees?",
        "answer": "Excluded items are still paid for, usually at on-demand rates. A low fee with long exclusions can cost more overall."
      },
      {
        "question": "What evidence should a provider give for reduced downtime?",
        "answer": "Ask for references from similar clients and sample service reports, with response and resolution data against the SLA."
      },
      {
        "question": "Is an AMC worth it for a small office?",
        "answer": "Run the calculation with your own figures. If downtime is rare and cheap, <a href=\"/oncall-it-support-dubai\">on-demand support</a> may cost less."
      }
    ]
  },
  "toc": [
    {
      "id": "what-you-are-comparing",
      "label": "What You Are Comparing"
    },
    {
      "id": "step-1-estimate-your-cost-of-downtime",
      "label": "Estimate Your Cost of Downtime"
    },
    {
      "id": "step-2-an-illustrative-calculation",
      "label": "An Illustrative Calculation"
    },
    {
      "id": "step-3-compare-exclusions",
      "label": "Compare Exclusions"
    },
    {
      "id": "step-4-normalize-the-quotes",
      "label": "Normalize the Quotes"
    },
    {
      "id": "value-beyond-the-calculation",
      "label": "Value Beyond the Calculation"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "IT AMC in Dubai",
    "text": "Written scope, listed exclusions and a 0–10 minute remote response on all priorities.",
    "cta": {
      "text": "Explore IT AMC",
      "href": "/it-amc-dubai"
    }
  },
  "cta": {
    "heading": "Want the numbers for your business?\nWe will run them with you.",
    "text": "Share your support history and headcount. We will build the comparison with your figures, assumptions visible.",
    "buttons": [
      {
        "text": "Run my AMC comparison",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "Explore IT AMC",
        "href": "/it-amc-dubai",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "5-key-questions-to-ask-an-it-company-in-dubai",
    "reduce-it-effort-with-centralized-data-backup",
    "ransomware-in-uae-prepare-for-ai-powered-cyberattacks"
  ]
};
