// Built from the design handoff (hospitality-wifi-edited.html), on the shared solution-page sections.
// Visible content only: the head tags and JSON-LD are in ./seo.ts (AGENTS.md "SEO files: one per page").
import type { CyberSolutionContent } from "../types";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS, ROUTES, partnerLogo } from "../shared/it-infrastructure-shared";

const SLUG = "hospitality-wifi-solutions";
const FORM = "#enquiry";
const IMG = "/assets/images/hospitality-wifi";
const HERO_ALT = "Guest working on a laptop beside a resort pool, with a Wi-Fi access point on the ceiling above";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  people: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M15 14.500c3 0 6 2 6 5.500\"/>",
  bell: "<path d=\"M4 18h16M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4\"/>",
  building: "<path d=\"M4 21V4h10v17M14 9h6v12M2 21h20M7.5 8h3M7.5 12h3M7.5 16h3M17 13v.01M17 17v.01\"/>",
  key: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 8-8M16 7l3 3\"/>",
  bars: "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>",
  event: "<path d=\"M3 5h18v10H3zM12 15v3M8 21l4-3 4 3\"/>",
  shield: "<path d=\"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>",
  cabling: "<path d=\"M6 3v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6\"/><rect x=\"3\" y=\"3\" width=\"6\" height=\"4\"/><rect x=\"15\" y=\"17\" width=\"6\" height=\"4\"/>",
  monitor: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M6.5 10H9l1.5-2.5L13 12.500l1.500-2.500h3\"/>",
  bed: "<path d=\"M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6\"/><circle cx=\"6.5\" cy=\"11.5\" r=\"1.6\"/>",
  card: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 10h18M7 15h4\"/>",
  clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
};

export const hospitalityWifiSolutions: CyberSolutionContent = {
  slug: SLUG,
  pageName: "Hospitality Wi-Fi Solutions", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Wi-Fi Solutions", href: ROUTES.wifi }, { label: "Hospitality Wi-Fi" }],
    tag: "Hospitality Wi-Fi Solutions · Dubai & UAE",
    heading: "Wi-Fi for Hotels\nand Resorts in Dubai",
    highlightLast: 4,
    description:
      "Reliable Wi-Fi shapes how guests rate their stay. GS IT designs, installs and supports Wi-Fi for hotels, resorts and serviced apartments across the UAE, from the guest room to the pool deck.",
    buttons: [
      { text: "Compare hotel designs", href: "#placement", outline: false, hideUrl: true },
      { text: "Book a site survey", href: FORM, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Serving businesses in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "Clients across the UAE" },
      { value: "0–10 min", desc: "Remote response for AMC clients" },
      { value: "Up to 24/7", desc: "Remote support, depending on your plan" },
    ],
    image: { src: `${IMG}/hotel-wifi-hero.webp`, alt: HERO_ALT, width: 1886, height: 834 },
    mobileImage: `${IMG}/hero-mobile.jpg`,
  },
  sections: [
    {
      id: "clients",
      type: "partners",
      boxedLogos: true,
      head: {
        tag: "Hospitality clients",
        heading: "Trusted by Hotels\n& Resorts Across the UAE",
        highlightLast: 5,
        subhead: "Our clients include luxury hotels and international hotel groups.",
      },
      logos: [
        { src: "/assets/images/home/org/org21.svg", alt: "Bvlgari Hotels and Resorts", width: 190, height: 73 },
        { src: "/assets/images/home/org/org5.svg", alt: "Sofitel Luxury Hotels", width: 190, height: 73 },
        { src: "/assets/images/home/org/org19.svg", alt: "Pullman Hotels and Resorts", width: 190, height: 73 },
        { src: "/assets/images/home/org/org3.svg", alt: "Swiss International Hotels and Resorts", width: 190, height: 73 },
      ],
    },
    {
      id: "overview",
      type: "tiles",
      head: {
        tag: "Network Requirements",
        heading: "Hotel Wi-Fi Planned Around\nGuests, Staff & Building Systems",
        highlightLast: 5,
        subhead: "Hotel Wi-Fi carries guest devices, staff applications and building systems at the same time. GS IT plans coverage, capacity and security to support them all from one network.",
      },
      items: [
        {
          icon: I.people,
          title: "Your Guests",
          text: "Guests expect a simple login, stable video calls and smooth streaming on several devices, even during the busiest evening hours.",
        },
        {
          icon: I.bell,
          title: "Your Team",
          text: "Consistent coverage in rooms and service corridors supports housekeeping apps, mobile check-in and tableside ordering.",
        },
        {
          icon: I.building,
          title: "Your Building",
          text: "Door locks, room controls, TVs, cameras and payment terminals need a separate part of the network, protected from guest traffic.",
        },
      ],
    },
    {
      id: "placement",
      type: "placement",
      head: {
        tag: "Access point placement",
        heading: "The Best Wi-Fi System for Hotels\nStarts in the Guest Room",
        highlightLast: 5,
        subhead: "Placement affects coverage more than the brand. Compare the common hotel designs and where each one fits.",
      },
      items: [
        {
          badge: "Recommended",
          featured: true,
          image: { src: `${IMG}/placement-1.svg`, alt: "Hotel floor plan with an access point in every guest room and even signal in all rooms", width: 400, height: 250 },
          title: "One in Every Room",
          text: "Direct in-room signal avoids walls and fire doors, and a wall unit can also connect the TV and phone.",
          rows: [
            { label: "Best for", text: "New hotels, full refurbishments and rooms with heavy walls" },
            { label: "Key considerations", text: "Most access points and one cable run to each room" },
          ],
        },
        {
          badge: "Good for lighter walls",
          image: { src: `${IMG}/placement-2.svg`, alt: "Hotel floor plan with one access point shared by about three rooms, placed in alternating rooms", width: 400, height: 250 },
          title: "One for About Three Rooms",
          text: "An access point in every third room shares its signal with the rooms on either side through lighter walls.",
          rows: [
            { label: "Best for", text: "Partition walls and tighter project scopes" },
            { label: "Key considerations", text: "A survey has to prove the signal reaches the rooms in between" },
          ],
        },
        {
          badge: "Weakest in the rooms",
          image: { src: `${IMG}/placement-3.svg`, alt: "Hotel floor plan with access points only in the corridor and signal fading toward the windows", width: 400, height: 250 },
          title: "Along the Corridor",
          text: "Installation is quick, but doors and bathrooms weaken the signal before it reaches the bed and desk.",
          rows: [
            { label: "Best for", text: "Corridor roaming, alongside in-room units" },
            { label: "Key considerations", text: "Weak signal by the window, where guests sit and work" },
          ],
        },
      ],
      keyLabels: { strong: "Stronger signal", weak: "Weaker signal", note: "(Illustration only. Your survey shows the real pattern.)" },
      foot: {
        text: "The brand comes after the design. Room count, wall type, your login method and who will run the network day to day decide which one fits. See the",
        hashLink: { text: "hotel Wi-Fi brands we supply", href: "#partners" },
      },
    },
    {
      id: "coverage",
      type: "table",
      head: {
        tag: "Property coverage",
        heading: "Hotel Wi-Fi Solutions\nfor Every Part of the Property",
        highlightLast: 6,
        subhead: "A ballroom and a bedroom need different designs. We plan each area for how people use it at its busiest.",
      },
      label: "Hotel Wi-Fi design by area",
      columns: ["Area", "What it has to handle", "How we design it"],
      plainLast: true,
      rows: [
        { label: "Guest Rooms", cells: ["Streaming, video calls and smart TVs, all peaking in the evening", "An access point in every room, or one shared by about three rooms, with a speed limit per device to reduce the effect of heavy use in one room"] },
        { label: "Lobby & Reception", cells: ["Arrivals connecting at once, plus mobile check-in", "Access points placed for the crowd at the desk, and hardware agreed with your interior designer"] },
        { label: "Restaurants & Bars", cells: ["Tableside ordering and card terminals next to guest phones", "Staff and payment devices on their own network, with priority over guest traffic"] },
        { label: "Ballrooms & Meeting Rooms", cells: ["Hundreds of people connecting within minutes", "A high-density design that allows for about three devices per delegate, and can give each event its own network"] },
        { label: "Pool, Beach & Gardens", cells: ["Heat, dust and open space with few places to mount", "Weather-rated access points, wired where a cable can reach, with antennas aimed at the seating"] },
        { label: "Back of House", cells: ["Housekeeping, engineering, stores and staff areas", "Access points planned for service corridors, stairwells and basements as well as offices"] },
      ],
      after: [
        {
          kind: "band",
          title: "Get a Wi-Fi plan for your whole property",
          text: "Our engineers survey your guest rooms, public areas and outdoor spaces, and recommend a design that suits your hotel.",
          buttons: [{ text: "Book a site survey", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "solutions",
      type: "roleGrid",
      columns: 3,
      head: {
        tag: "What we deliver",
        heading: "Hospitality Wi-Fi Solutions\nfrom Cabling to Guest Login",
        highlightLast: 5,
        subhead: "Take the full project or only the part you need. Each piece works with what you already have where it is worth keeping.",
      },
      items: [
        { icon: I.key, title: "Guest Login & PMS Link", text: "Guests sign in with a room number and surname, or a code. With a supported property management system, access can end at checkout." },
        { icon: I.bars, title: "Bandwidth Control", text: "Set fair limits per device or per room, and offer a faster tier to suites, loyalty members or paying guests." },
        { icon: I.event, title: "Event & Conference Wi-Fi", text: "Give each event its own network name, login and share of the bandwidth, then switch it off when the event ends." },
        { icon: I.shield, title: "Content Filtering", text: "Limit access to harmful and unsuitable sites on the guest network and keep guest devices apart." },
        { icon: I.cabling, title: "Cabling & Switching", text: "Access points need power and a network link. We install both and test the cabling with Fluke equipment." },
        { icon: I.monitor, title: "Monitoring & Reports", text: "See which access points are down, where the network is busiest and which floors need attention." },
      ],
      after: [
        {
          kind: "band",
          title: "Managed Wi-Fi for hotels",
          text: "No network engineer on site? We monitor the Wi-Fi remotely, run health checks and fix faults under a managed agreement.",
          buttons: [{ text: "Explore managed Wi-Fi", href: ROUTES.managedWifi }],
        },
      ],
    },
    {
      id: "security",
      type: "dividedFeatures",
      head: {
        tag: "Network separation",
        heading: "Guests on One Network,\nHotel Systems on Another",
        highlightLast: 4,
        subhead: "They share the same cables and access points. The rules between them keep a guest’s laptop away from your reservations.",
      },
      items: [
        { icon: I.bed, title: "Guest Network", text: "Guest devices connect to the internet only, without access to hotel systems or the devices of other visitors." },
        { icon: I.bell, title: "Staff Network", text: "Personal logins on tablets, handsets and laptops let you remove access when an employee leaves." },
        { icon: I.card, title: "Payment Network", text: "A dedicated segment for card terminals and points of sale supports your PCI DSS assessment." },
        { icon: I.building, title: "Building Network", text: "Faults in locks, cameras or room controls are easier to contain when building systems run separately." },
      ],
    },
    {
      id: "projects",
      type: "checkColumns",
      head: {
        tag: "Project types",
        heading: "Opening a New Hotel or\nUpgrading a Busy One",
        highlightLast: 4,
        subhead: "The same design principles apply to new and operating hotels, with schedules planned around construction or guest activity.",
      },
      columns: [
        {
          title: "New Hotel or Refurbishment",
          items: [
            "Access points are marked on the reflected ceiling and MEP drawings.",
            "Cable runs go in before the ceilings close.",
            "Rack rooms and power are agreed with the MEP contractor.",
            "Mounting positions and finishes are agreed with your designer.",
            "Signal is checked before handover.",
          ],
        },
        {
          title: "Operating Hotel",
          dark: true,
          items: [
            "Existing cabling is tested first, so sound cable can stay.",
            "Work is planned floor by floor, around the rooms you release.",
            "Noisy work is scheduled around your guests.",
            "Each switchover is planned with your team in advance.",
            "Your guest network name can stay the same.",
          ],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      plain: true,
      head: {
        tag: "How it works",
        heading: "From Site Survey\nto Tested Handover",
        highlightLast: 3,
        subhead: "A planned process takes your hotel Wi-Fi from the first walk-through to the final signal check.",
      },
      items: [
        { number: "01", title: "Site Survey", description: "We walk the rooms, public areas and back of house, and measure the signal and interference you have today." },
        { number: "02", title: "Design & Sign-Off", description: "You get access point positions on your floor plans, an equipment list and the login journey to approve." },
        { number: "03", title: "Cabling & Switching", description: "Cables, racks and power are installed, labeled and tested before any access point goes up." },
        { number: "04", title: "Access Points & Networks", description: "Units are mounted and tuned. Guest, staff, payment and building networks are kept apart." },
        { number: "05", title: "Login & PMS Testing", description: "We test guest sign-in, and any link to your property management system, with your front desk." },
        { number: "06", title: "Verification & Handover", description: "We check the signal in rooms and public areas, then hand over the drawings and logins." },
      ],
    },
    {
      id: "why",
      type: "choices",
      columns: 3,
      head: {
        tag: "Why GS IT",
        heading: "One Partner\nfor the Whole Hotel Network",
        highlightLast: 5,
        subhead: "Hotel Wi-Fi problems often start in the cabling, the switch or the firewall. We cover all of them.",
      },
      groups: [
        {
          items: [
            {
              icon: I.cabling,
              title: "Complete Network Support",
              text: { text: "Cabling, switches, firewall and Wi-Fi come from one company, giving you a single contact when a room goes offline." },
            },
            {
              icon: I.building,
              title: "Beyond Wi-Fi",
              text: {
                text: "The same network can carry hotel IPTV, digital signage, access control and CCTV. We plan them together so they do not compete.",
                links: [
                  { text: "hotel IPTV", href: "/hospitality-iptv" },
                  { text: "digital signage", href: "/digital-signage-solutions" },
                  { text: "access control", href: "/access-control-systems" },
                ],
              },
            },
            {
              icon: I.clock,
              title: "Support After Opening",
              text: {
                text: "Clients on an annual maintenance contract get a remote response within 0–10 minutes, with up to 24/7 support by plan.",
                links: [{ text: "annual maintenance contract", href: ROUTES.itAmc }],
              },
            },
          ],
        },
      ],
    },
    {
      id: "partners",
      type: "choices",
      columns: 3,
      head: {
        tag: "Technology partners",
        heading: "Hotel Wi-Fi Brands\nWe Supply & Install",
        highlightLast: 4,
        subhead: "GS IT recommends a Wi-Fi brand after the site survey, based on your property layout, existing systems and budget.",
      },
      groups: [
        {
          items: [
            {
              logo: { src: "/assets/images/partners/cisco-logo.svg", alt: "Cisco logo" },
              title: "Cisco",
              text: { text: "Wall-plate access points for guest rooms and ceiling models for public areas, run from the cloud or a controller on site." },
              rows: [{ label: "Often a fit for", text: "Hotel groups that standardize on Cisco", blue: true }],
              link: { text: "Cisco access points", href: "/cisco-wireless-access-points" },
            },
            {
              logo: partnerLogo("hpe-logo.png", "HPE logo"),
              title: "HPE Aruba Networking",
              text: { text: "Hospitality access points with wired ports for in-room devices, managed from the cloud or on site." },
              rows: [{ label: "Often a fit for", text: "Hotel groups that want one view across properties", blue: true }],
            },
            {
              logo: { src: "/assets/images/partners/fortinet-logo.svg", alt: "Fortinet logo" },
              title: "Fortinet",
              text: { text: "Wall-plate access points with wired ports for TVs and phones, managed from the FortiGate firewall." },
              rows: [{ label: "Often a fit for", text: "Hotels that want Wi-Fi and security in one place", blue: true }],
              link: { text: "FortiAP access points", href: "/fortinet-fortiap-products" },
            },
            {
              logo: { src: "/assets/images/partners/huawei-logo-2.png", alt: "Huawei logo" },
              title: "Huawei",
              text: { text: "In-room Wi-Fi 7 access points with four wired ports, plus outdoor models for pools and gardens." },
              rows: [{ label: "Often a fit for", text: "New hotels that want Wi-Fi 7 in every room", blue: true }],
              link: { text: "Huawei access points", href: "/huawei-wlan-solutions" },
            },
            {
              logo: { src: "/assets/images/partners/ubiquiti-unifi-logo-2.png", alt: "Ubiquiti UniFi logo" },
              title: "Ubiquiti UniFi",
              text: { text: "In-wall, ceiling and outdoor access points, all managed from one UniFi console." },
              rows: [{ label: "Often a fit for", text: "Boutique hotels and serviced apartments", blue: true }],
              link: { text: "UniFi access points", href: "/ubiquiti-scalable-wi-fi" },
            },
            {
              logo: partnerLogo("omada-tp-link-logo.png", "Omada by TP-Link logo"),
              title: "TP-Link Omada",
              text: { text: "Wall-plate, ceiling and outdoor access points with a branded guest login page, run from one Omada controller." },
              rows: [{ label: "Often a fit for", text: "Budget-conscious hotels and serviced apartments", blue: true }],
            },
          ],
        },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions",
        highlightLast: 0,
        subhead: "",
      },
      left: 4,
      items: [
        {
          question: "What is the best Wi-Fi system for hotels?",
          answer:
            "The best Wi-Fi system for hotels suits the building's walls, separates guest and hotel traffic, and can link the login to your property management system. An access point in each guest room gives the strongest coverage, while a shared design can work where walls are light. We recommend the brand after a site survey.",
        },
        {
          question: "How many access points does a hotel need?",
          answer:
            "It depends on the design. With an access point in every room, count your rooms and add units for corridors, public areas and outdoor spaces. In a shared design, one unit covers about three rooms where the walls are light. A site survey confirms the number for your building.",
        },
        {
          question: "Can hotel Wi-Fi connect to our property management system?",
          answer:
            "Yes, where your property management system supports the link. The link can verify guests at login, close access after departure and add paid upgrades to the room bill. We check compatibility with your system's provider during the design stage, before you commit to a login platform.",
        },
        {
          question: "Can you upgrade our Wi-Fi without closing the hotel?",
          answer:
            "Yes. We upgrade the hotel in stages, using the rooms you can release and quiet hours for noisy tasks. Existing cabling is checked at the start, and reusing sound cable means less time inside guest rooms.",
          links: [{ text: "Existing cabling is checked", href: ROUTES.cabling }],
        },
        {
          question: "How much internet bandwidth does a hotel need?",
          answer:
            "Plan bandwidth around the busiest evening hour. Occupancy, devices per guest, TV streaming and events all count. We look at your current peak usage, or your room count and event capacity for a new hotel, then recommend a line size to order from your internet provider.",
        },
        {
          question: "How do you keep guest Wi-Fi separate from hotel systems?",
          answer:
            "Guests, staff, payment terminals and building systems each get their own network on the same equipment. Firewall rules control what can pass between them, and guest devices are blocked from seeing one another. A guest can reach the internet but not your reservations, locks or cameras.",
          links: [{ text: "Firewall rules", href: ROUTES.ngfw }],
        },
        {
          question: "Are there rules for offering guest Wi-Fi in the UAE?",
          answer:
            "Yes. Wireless equipment needs TDRA type approval and must stay within the power limits TDRA sets for each band. The 6 GHz band, used by Wi-Fi 6E and Wi-Fi 7, is for indoor use only. If you collect guest details at login, have your legal team review the login page wording against UAE data protection law.",
        },
        {
          question: "Do you support hotel Wi-Fi after installation?",
          answer:
            "Yes. You can add the Wi-Fi to an annual maintenance contract or choose a managed service with remote monitoring and health checks. Support hours depend on your plan, up to 24/7. Equipment also carries its manufacturer's warranty.",
          links: [
            { text: "annual maintenance contract", href: ROUTES.itAmc },
            { text: "managed service", href: ROUTES.managedWifi },
          ],
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Plan Your\nHotel Wi-Fi",
    text: "Tell us about the property. We will come back with questions, a survey date and a clear idea of what the project involves.",
    // Shown as plain lines under the text: what to tell us
    steps: [
      { title: "Room count and number of floors", text: "" },
      { title: "Ballrooms, restaurants and outdoor areas to cover", text: "" },
      { title: "Your property management system", text: "" },
      { title: "Where guests complain today", text: "" },
    ],
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Book a Hotel Wi-Fi Survey",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: {
      name: "rooms",
      label: "Number of rooms",
      empty: "Select",
      options: ["Up to 50", "51 to 150", "151 to 300", "More than 300"],
    },
    fields: [
      { name: "stage", label: "Project stage", type: "select", show: ["consultation"], empty: "Select", options: ["New hotel", "Refurbishment", "Operating hotel upgrade", "Support for existing Wi-Fi"] },
      { name: "hotel", label: "Hotel and location", type: "text", show: ["consultation"], full: true, placeholder: "Name, area" },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: slow Wi-Fi on floors 4 to 6 every evening.",
    engineer: "Wi-Fi specialist",
    submit: "Submit request",
  },
};
