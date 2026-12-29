# Task: apply the final content review to the commercial building CCTV page

Page: https://gsit-pink.vercel.app/commercial-building-cctv-surveillance-system
Source: "SEO UPDATES - REVAMP 2026.xlsx", sheet "final content reviews", rows 340-388. Every item is marked "do".

## Rules

1. First find the source file for this page, its FAQPage schema (JSON-LD), and the shared header and footer. Search for the "Current" text to locate each item.
2. Use the new wording exactly as written. Do not rewrite it or change anything that is not listed.
3. Where an item says **+ schema**, make the same change to that answer in the FAQPage schema. The visible answer and the schema answer must match.
4. Keep the existing layout, styles, classes and heading levels.
5. If a "Current" text is missing or already changed, do not guess. Skip it and list it in your report.
6. Section C changes the header and footer on every page of the site. Edit the shared component if there is one. If the markup is repeated in each page, update every copy.
7. Before linking to an internal page, check that it exists in the project. If it does not, report it.
8. Do not commit, push or deploy until I approve.

## A. CTAs

**343. Hero, first button** (opens the ending form)
- Current: Get a free consultation
- New: "Coverage zones", linked to the "Where Cameras Go in a Commercial Building" section (`#cb-coverage`)

**344. Hero, second button** (a phone link)
- Current: Call +971 4 578 6518
- New: "Book a site survey", linked to the ending form (`#cb-quote`)

## B. Content

**346. Hero, background picture**
- Current: a television in a living room
- New: a lobby of a commercial tower that shows ceiling CCTV cameras. The "Updates" sheet marks this as done, but the review says the page still shows the television.
- Desktop file: `/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-hero.webp`. Brief: a realistic photo of a Dubai commercial tower lobby with ceiling dome cameras and a security desk, natural lighting, clean composition, subject on the right so the left stays clear for the H1, same wide crop as now.
- Mobile file (also the current share image): `/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-mob-banner.jpeg`. Use the same photo in the mobile crop, with the cameras and the lobby centered.
- Alt text for both: "CCTV dome cameras covering the lobby of a commercial tower in Dubai"
- Look for a suitable replacement in the project first. If there is none, leave the picture and its alt text as they are and ask me for the photo.

**347. Hero, caption**
- Current: Advanced surveillance for office towers, malls and mixed-use buildings, with wide coverage, clear visibility and 24/7 monitoring that helps detect issues early.
- New: "GS IT designs and installs commercial building CCTV across the UAE for office towers, malls and mixed-use buildings. Your security team can view all shared areas from one dashboard."

**348. Hero, stats 1, 2 and 4** (leave stat 3 as it is)
- Current: 14+ years / 1,000+ CCTV projects in the UAE; SIRA approved / Buildings, malls & ATMs; 24/7 support / Monitoring help & maintenance
- New (value / label):
  - Stat 1: 1,000+ CCTV projects / Delivered in the UAE over 14+ years
  - Stat 2: SIRA approved / For regulated buildings and malls
  - Stat 4: 24/7 support / Remote help and maintenance

**349. Supply & Installation card**
- Current: 4K and HDR cameras for high-contrast lobbies, and IP-rated, vandal-proof cameras outdoors, on wired PoE or wireless links.
- New: "4K and HDR cameras for bright lobbies, and IP-rated, vandal-resistant cameras outdoors. Cameras connect by wired PoE, or by wireless link where SIRA has approved it."
- Keep the existing link on the word "cabling" if this card has one. If the new wording leaves no place for it, report it.

**350. Recording & Storage card**
- Current: On-site NVR recording with cloud backup, sized to SIRA retention with spare capacity and automatic restart after power cuts.
- New: "On-site NVR recording sized to SIRA retention, with spare capacity, automatic restart after power cuts and optional cloud backup."
- Current second line: You get: footage that survives hardware damage.
- New second line: "You get: an off-site copy of your footage when you add cloud backup."

**351. Three texts**
- Camera plan, Lobby & entrance
  - Current: Identify everyone entering and leaving the building, at 25 fps.
  - New: "Identify everyone entering and leaving the building."
- What SIRA requires in commercial buildings
  - Current: 25 fps at entrances & ATMs
  - New: "25 fps live view on all cameras"
- FAQ 6 **+ schema**
  - Current: Footage must be recorded at 10 fps or more, and 25 fps at entrances, cash counters and ATMs.
  - New: "Footage must be recorded at 10 fps or more, and the live view of each camera must run at 25 fps or more."

**352. Three texts**
- Camera plan, ATM
  - Current: Identify each user with a recognition view, plus the cash slot and refilling angle.
  - New: "Identify each user, with a second view of the cash-filling side."
- What SIRA requires in commercial buildings
  - Current: ATMs need a recognition view of the user, cash slot and refilling angle.
  - New: "ATMs need one camera on the user and one view of the cash-filling side."
- FAQ 7 **+ schema**
  - Current: ATMs need recognition-view coverage that captures the user clearly, plus the cash slot and the refilling angle. A face-only view is not enough, and ATM footage must be kept for at least 75 days.
  - New: "An ATM needs a camera that clearly shows the user and a camera that shows the cash-filling angle. SIRA also asks for at least 75 days of ATM footage, compared with 31 days for other cameras."

**353. The building's system, last line**
- Current: SIRA rules usually apply to the building
- New: "The building must meet SIRA's CCTV rules in Dubai"

**354. Step 03**
- Current: You see every camera on your floor plans, with an itemized quotation.
- New: "You see all cameras on your floor plans, with an itemized quotation. SIRA approves the plan before installation starts."

**355. Step 04 and FAQ 8**
- Step 04
  - Current: Cameras are installed floor by floor without disrupting tenants, and linked with alarms and access control.
  - New: "We agree the working hours with building management, install one floor at a time, and link alarms and access control."
- FAQ 8, last sentence **+ schema**
  - Current (end of the sentence): we connect it without disrupting current operations
  - New, replacing the whole last sentence: "This speeds up response during incidents, and we test the connection before handover."

**356. Caption on the photo of outdoor cameras on a pole**
- Current: Installed floor by floor, without disrupting tenants.
- New: "Outdoor cameras cover entrances and car parks."

**357. FAQ 1, answer + schema**
- Current: The best systems are weatherproof, SIRA-compliant and built for busy spaces: high-definition cameras, strong night visibility, cloud and on-site storage, and 24/7 remote monitoring. When planned properly, they close security gaps without getting in the way of daily operations.
- New: "A good system for a commercial building uses cameras that meet SIRA's technical rules, with clear night images, secure storage and one viewing platform for the security desk. Outdoor cameras also need a rating of IP66 or higher."

**358. FAQ 3, one sentence + schema**
- Current: For SIRA-regulated buildings, wired installation is preferred unless SIRA has given prior consent for wireless.
- New: "SIRA-regulated security systems require wired connections unless SIRA has approved the use of wireless connections."

**359. FAQ 4, answer + schema**
- Current: Cloud storage makes monitoring easier for growing teams and keeps footage safe even if on-site hardware is damaged. Most buildings combine on-site NVR recording with cloud backup for remote access.
- New: "Not always. On-site NVR recording is enough for many buildings. Cloud backup adds an off-site copy in case the recorder is damaged or stolen, and we include it in the quote if you need it."

**360. The Building System & Tenant Systems, intro**
- Current: In a multi-tenant building, two kinds of CCTV work side by side. We plan both so nothing falls between them.
- New: "A multi-tenant building has one system for the common areas and separate systems inside the units. We plan them together to avoid gaps in coverage."

**361. New section directly below "Why GS IT"**
- The page has no technology partners section. Add one:
  - Eyebrow: Technology partners
  - Title, on two lines: "CCTV Brands" / "We Work With"
  - Logos: Dahua, Hanwha Vision, Axis Communications and Avigilon
- Use the logo files from the `/cctv-solutions` page, and reuse that page's partner section markup and styles if it has one.

## C. Header and footer links (every page of the site)

| Row | Link and location | Now | Change |
|---|---|---|---|
| 363 | Logitech (header menu, Product & licensing, Video Conferencing Systems) | Goes to `/logitech-meeting-room-devices` | Link to `/logitech-partner-dubai` |
| 364 | Yeastar (header menu, Product & licensing, Meeting Room Scheduler) | Goes to `/meeting-room-solutions` | Link to a page about Yeastar room scheduling, or remove Yeastar from this list until there is one |
| 365 | Technology partners (header menu, Company) | Nothing opens | Link to `/technology-partners` |
| 366 | Biometric Time & Attendance (header menu, Solutions, ELV & Surveillance) | Nothing opens | Link to `/biometric-attendance-solutions-dubai` |
| 367 | Case studies (header) | Goes to the home page | Link to the case studies page when it is ready. Until then, remove it from the header |
| 368 | Privacy (footer) | Goes to the home page | Link to the privacy policy page |
| 369 | Legal Page (footer) | Goes to the home page | Link to the legal page, or remove it until the page is ready |
| 370 | Modern Slavery Statement (footer) | Goes to the home page | Link to the statement, or remove it until the page is ready |
| 371 | SIRA CCTV Solutions (header menu, Solutions, ELV & Surveillance, and footer) | Goes to `/cctv-solutions` | Link both to `/sira-approved-cctv-company-dubai` |

For rows 364, 367, 369 and 370, check whether the page exists, then link or remove as described. For row 368, if there is no privacy policy page, leave the link and tell me.

## D. Style fixes

**373. Ending form, button**
- Current: Get a Free Consultation
- New: "Submit request"

**374. Hero, eyebrow**
- Current: CCTV Solutions · Commercial Buildings
- New: "Building Security Systems · Dubai & UAE"

**375-380. Titles**

| Row | Location | Current | New |
|---|---|---|---|
| 375 | Commercial Building CCTV: The Essential Checklist, titles under "The risk" | Privacy Compliance | Unclear privacy rules |
| 375 | Same | Network Efficiency | Overloaded network |
| 375 | Same | Cost Transparency | Unexpected costs |
| 375 | Same | Environment-Ready | Cameras unsuited to the site |
| 376 | The Building System & Tenant Systems, two card titles | The building's system | The Building's System |
| 376 | Same | Tenant systems | Tenant Systems |
| 377 | SIRA Compliance & Ongoing Maintenance, two card titles | What SIRA requires in commercial buildings | What SIRA Requires in Commercial Buildings |
| 377 | Same | Keep every floor recording | Maintenance for Your Recording System |
| 378 | How We Install Commercial Building CCTV, five step titles | Consultation & building survey | Consultation & Building Survey |
| 378 | Same | Network & cost review | Network & Cost Review |
| 378 | Same | Camera layout & quote | Camera Layout & Quote |
| 378 | Same | Installation & integration | Installation & Integration |
| 378 | Same | Testing & handover | Testing & Handover |
| 379 | Why Choose GS IT for Commercial Building CCTV Installation?, four card titles | SIRA-approved installation | SIRA-Approved Installation |
| 379 | Same | Custom commercial CCTV | Custom Commercial CCTV |
| 379 | Same | Scalable CCTV technology | Scalable CCTV Technology |
| 379 | Same | 24/7 support & maintenance | 24/7 Support & Maintenance |
| 380 | Related Services, card titles | All CCTV solutions | All CCTV Solutions |
| 380 | Same | Retail store CCTV | Retail Store CCTV |
| 380 | Same | Residential buildings | Residential Buildings |

**381. Title of the section with the eyebrow "Related services"**
- Current: Related Services
- New, on two lines: "More CCTV Services" / "for Property Managers". Keep the eyebrow.

**382. FAQ section, title**
- Current: Commercial Building CCTV Questions
- New, on two lines: "Frequently Asked Questions" / "on Commercial Building CCTV"

**383. Reliable CCTV for Commercial Building Surveillance, intro**
- Current: Busy towers and malls make blind spots risky. A well-designed system reduces theft and safety incidents, gives clear evidence for liability claims and cuts the need for on-site patrols.
- New: "Blind spots are a bigger risk in buildings with many visitors. A well-planned system helps prevent theft and gives your security team a wider view of the building."

**384. Two texts**
- Maintenance & 24/7 Support card
  - Current: Scheduled maintenance checks across every floor, with 24/7 support from our team to prevent operational delays.
  - New: "Scheduled checks on all floors, with 24/7 remote support when a camera or recorder stops working."
- Why Choose GS IT, 24/7 support & maintenance
  - Current: Round-the-clock assistance and scheduled maintenance checks to prevent operational delays.
  - New: "Remote help at any hour, and engineers who visit the building when a fault needs work on site."

**385. Two texts**
- How We Install Commercial Building CCTV, intro
  - Current: Real planning and compliance first, then a streamlined installation that keeps the building running.
  - New: "Each project starts with a survey and a SIRA review. The installation follows a floor-by-floor schedule while the building stays open."
- Why Choose GS IT, end of the intro
  - Current: backed by real planning and compliance.
  - New: "CCTV for commercial buildings of all sizes in the UAE, with cabling, access control and maintenance from the same company."
  - The "Current" text is only the end of the intro, while the new text is a full sentence. Show me the full intro before and after this change.

**386. Four "no hidden fees / costs" texts**
- Step 02
  - Current contains: with no hidden fees
  - New: "We check the network capacity and add maintenance, licensing and future upgrades to the cost plan."
- FAQ 2, last sentence **+ schema**
  - Current contains: so there are no hidden fees
  - New: "The quote lists maintenance, licensing and upgrades separately."
- Consultation panel line
  - Current contains: no hidden costs
  - New: "Itemized quote before work starts"
- Ending step
  - Current contains: with no hidden costs
  - New: "Every camera on your floor plans, with an itemized price."

**387. FAQ 10, first sentence + schema**
- Current: Regular software updates, lens cleaning, connection checks and system health monitoring.
- New: "SIRA-regulated buildings need at least four preventive visits a year, with cleaning, updates and a recording test."

**388. List lines in sentence case: change "&" to "and"**
- Lobbies, lifts, stairwells, car parks & loading areas -> Lobbies, lifts, stairwells, car parks and loading areas
- Shops & offices may have their own SIRA rules -> Shops and offices may have their own SIRA rules
- Network & SIRA review -> Network and SIRA review
- Change only these three lines. Titles keep their "&".

## Check before you finish

1. Search the project for each "Current" text on this page and confirm that none is left by mistake.
2. Compare the visible answers to FAQ 1, 2, 3, 4, 6, 7, 8 and 10 with the FAQPage schema. They must match, and the JSON-LD must be valid.
3. Confirm that `#cb-coverage` and `#cb-quote` exist on the page and that both hero buttons go to them.
4. Open the page at desktop and mobile widths. Check the hero, the new partners section, the two-line titles, and the header and footer.
5. Test every link changed in section C.

## Report

Give me a table with the row number, status (done / skipped / needs input), the file changed and a short note. List anything you could not find, any page that does not exist, and whether the hero photo is still needed.
