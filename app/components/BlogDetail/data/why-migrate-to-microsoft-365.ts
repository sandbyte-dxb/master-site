import type { BlogPostContent } from "../types";

// Blog 12: visible content, converted from the handoff page 12-why-migrate-to-microsoft-365.html. The SEO is in ../seo/why-migrate-to-microsoft-365.seo.ts
export const whyMigrateToMicrosoft365: BlogPostContent = {
  "slug": "why-migrate-to-microsoft-365",
  "category": "Cloud & AI",
  "title": [
    "Microsoft 365",
    "Migration Planning Guide"
  ],
  "hero": {
    "src": "/assets/images/blog/why-migrate-to-microsoft-365/hero.jpg",
    "alt": "Laptop showing Microsoft 365 migration progress beside a paper checklist",
    "width": 1856,
    "height": 654,
    "position": "34% 50%"
  },
  "card": {
    "src": "/assets/images/blog/why-migrate-to-microsoft-365/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/why-migrate-to-microsoft-365/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Laptop showing a Microsoft 365 migration progress screen for mailboxes and files beside a paper checklist"
  },
  "dek": "A step-by-step plan for moving email and files to Microsoft 365 with minimal disruption.",
  "date": "2026-12-29",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>A Microsoft 365 migration runs in six stages: discovery, design, pilot, bulk migration, cutover and post-migration support. Most problems come from skipped discovery, such as forgotten shared mailboxes, oversized files or apps that send mail through the old server. Test the move with a small pilot group first. Switch email delivery to Microsoft 365 at a quiet time, such as a weekend, and keep the old system available until users confirm their data has moved.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Discovery decides the outcome: mailboxes, files, permissions and dependencies.",
      "Pilot with a representative group before moving everyone.",
      "Cut over mail routing out of hours, with Domain Name System (DNS) changes planned in advance.",
      "Keep the source system until users confirm their data and a rollback window has passed."
    ]
  },
  "body": "<h2 id=\"why-businesses-move-to-microsoft-365\">Why Businesses Move to Microsoft 365</h2>\n<p>Most moves start with an aging mail or file server. Microsoft 365 replaces it with hosted email, shared files in SharePoint and OneDrive, and chat and meetings in Teams. Staff sign in with one account from the office, home or a client site, and security settings such as multifactor authentication are managed in one place.</p>\n<h2 id=\"stage-1-discovery\">Stage 1: Discovery</h2>\n<p>List everything that will move, and everything that depends on the current system.</p>\n<ul class=\"pt\">\n<li><strong>Mailboxes:</strong> users, shared mailboxes, resource mailboxes, sizes and archive data.</li>\n<li><strong>Files:</strong> file servers, other cloud drives, total size, very large files and deep folder paths.</li>\n<li><strong>Permissions:</strong> who has access to which shared folders and mailboxes.</li>\n<li><strong>Dependencies:</strong> scanners, printers, line-of-business apps and websites that send email through the current server.</li>\n<li><strong>Domains:</strong> every email domain and who controls its DNS.</li>\n<li><strong>Devices:</strong> which laptops and phones need reconfiguring, and whether they are managed.</li>\n</ul>\n<h2 id=\"stage-2-design-and-licensing\">Stage 2: Design &amp; Licensing</h2>\n<ul class=\"pt\">\n<li>Choose licenses by role: Business Premium adds device management and advanced security. Check current plans and prices, since many list prices rose in July 2026 and Microsoft now updates local currency prices every January.</li>\n<li>Plan identity: cloud-only accounts or synchronized from an on-premises directory.</li>\n<li>Turn on multifactor authentication (MFA) and baseline security settings before the first users move. Set users up with passkeys or an authenticator app, because Microsoft stops providing SMS and voice sign-in codes from February 1, 2027.</li>\n<li>Map file shares to SharePoint sites, Teams and OneDrive, and restructure the old folder tree during the move.</li>\n<li>Plan Microsoft 365 backup before the first mailbox moves.</li>\n</ul>\n<h2 id=\"stage-3-pilot\">Stage 3: Pilot</h2>\n<p>Move 5 to 10 users from different teams, including at least one heavy email user and one person who relies on shared mailboxes. Run the pilot for one to two weeks. Check:</p>\n<ul class=\"pt\">\n<li>Mail flow in and out, including from external partners.</li>\n<li>Calendars, shared mailboxes and delegate access.</li>\n<li>File access, sharing and sync on laptops and phones.</li>\n<li>Scanners and applications that send email.</li>\n</ul>\n<h2 id=\"stage-4-bulk-migration\">Stage 4: Bulk Migration</h2>\n<p>Copy mail and files to Microsoft 365 in the background while users keep working on the old system. Repeat the copy at regular intervals so the final cutover only needs to move recent changes. Track progress for each user so failed transfers are caught early.</p>\n<h2 id=\"stage-5-cutover\">Stage 5: Cutover</h2>\n<div class=\"phase\"><div class=\"when solo\">Cutover window, usually a weekend or evening</div>\n<ul class=\"pt\">\n<li>Lower DNS record time-to-live a few days before cutover.</li>\n<li>Switch mail exchange (MX) and related DNS records to Microsoft 365.</li>\n<li>Run a final incremental sync once the DNS change has taken effect, so late mail is not missed.</li>\n<li>Reconfigure Outlook and mobile devices, or use automatic setup for managed devices.</li>\n<li>Test inbound and outbound mail for every domain.</li>\n<li>Send users a short guide for the first morning.</li>\n</ul></div>\n<h2 id=\"rollback-plan\">Rollback Plan</h2>\n<p>Decide in advance what would trigger a rollback, such as mail not flowing for a set period. Keep the old system running and record the original DNS values so they can be restored. In practice, a well-run pilot makes rollback unlikely, but the plan should exist.</p>\n<h2 id=\"stage-6-post-migration-support\">Stage 6: Post-Migration Support</h2>\n<ul class=\"pt\">\n<li>Floor support or a dedicated helpdesk line for the first days.</li>\n<li>Check that missing items, permissions and shared calendars are resolved.</li>\n<li>Decommission the old system only after users confirm their data and a retention period has passed.</li>\n<li>Review license assignments after 30 days.</li>\n</ul>\n<h2 id=\"common-mistakes\">Common Mistakes</h2>\n<ul class=\"pt\">\n<li>Forgetting shared mailboxes or archives in discovery.</li>\n<li>Copying a messy file server structure straight into SharePoint.</li>\n<li>Leaving MFA until after migration.</li>\n<li>Switching off the old server too soon.</li>\n</ul>\n<p>GS IT is a Microsoft Solutions Partner for Modern Work and for Security. We plan and run migrations as part of our <a href=\"/microsoft-365\">Microsoft 365 services</a> and our <a href=\"/cloud-migration\">cloud migration</a> service. For license choices, see <a href=\"/microsoft-365-pricing-plans\">Microsoft 365 plans</a>.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "How long does a Microsoft 365 migration take?",
        "answer": "It depends on users, data volume and complexity. With a one to two week pilot, plan for several weeks. A very small team that moves in one step can finish in days, while large data volumes add time in discovery and pre-staging."
      },
      {
        "question": "Will users lose email during the move?",
        "answer": "With pre-staging and a planned DNS cutover, mail continues to flow. Some mail may arrive at the old system during DNS changes, which the final sync picks up."
      },
      {
        "question": "Should we move our file server to SharePoint or OneDrive?",
        "answer": "Personal files belong in OneDrive, while <a href=\"/onedrive-sharepoint-file-migration\">shared team files</a> belong in SharePoint or Teams. Restructure the old folder tree during the move."
      },
      {
        "question": "Do we need backup for Microsoft 365?",
        "answer": "Yes. Microsoft runs the service, but recovering deleted, corrupted or encrypted data is your responsibility, so plan a <a href=\"/backup-as-a-service\">dedicated backup</a> before you <a href=\"/microsoft-365-migration-service\">migrate</a>."
      }
    ]
  },
  "toc": [
    {
      "id": "why-businesses-move-to-microsoft-365",
      "label": "Why Businesses Move to Microsoft 365"
    },
    {
      "id": "stage-1-discovery",
      "label": "Discovery"
    },
    {
      "id": "stage-2-design-and-licensing",
      "label": "Design & Licensing"
    },
    {
      "id": "stage-3-pilot",
      "label": "Pilot"
    },
    {
      "id": "stage-4-bulk-migration",
      "label": "Bulk Migration"
    },
    {
      "id": "stage-5-cutover",
      "label": "Cutover"
    },
    {
      "id": "rollback-plan",
      "label": "Rollback Plan"
    },
    {
      "id": "stage-6-post-migration-support",
      "label": "Post-Migration Support"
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
    "heading": "Microsoft 365",
    "text": "Migration, licensing and ongoing management from a Microsoft Solutions Partner for Modern Work.",
    "cta": {
      "text": "See Microsoft 365",
      "href": "/microsoft-365"
    }
  },
  "cta": {
    "heading": "Planning a move to Microsoft 365?\nStart with discovery.",
    "text": "We will inventory your mailboxes, files and dependencies and give you a migration plan with timings.",
    "buttons": [
      {
        "text": "Plan my migration",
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
    "microsoft-csp-grace-period-ends-what-businesses-should-know-before-renewal",
    "passwordless-authentication-vs-mfa-in-business-security",
    "reduce-it-effort-with-centralized-data-backup"
  ]
};
