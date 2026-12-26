import { CANONICAL_SITE, canonicalUrl } from "../common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/audio-video-solutions`;

const title = "Audio Video Solutions in Dubai | Audio Visual Company | GS IT";
const description =
  "Audio video solutions in Dubai from GS IT: AV design, installation, programming and AMC for meeting rooms, boardrooms, venues and classrooms across the UAE.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Audio Visual Solutions for Every Space in Dubai | GS IT",
    description:
      "From meeting rooms and boardrooms to auditoriums and command centers, GS IT designs, installs, programs and maintains AV systems across Dubai and the UAE.",
  },
  // The page's own schema: breadcrumb (hidden site-wide) and FAQPage (added by the page).
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CANONICAL_SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Audio Video Solutions",
          item: URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Audio Video Solutions in Dubai",
      alternateName: "Audio Visual Solutions",
      serviceType: "Audio Visual Integration",
      category: "Audio Visual Services",
      url: canonicalUrl("/audio-video-solutions"),
      description:
        "GS IT delivers audio video solutions in Dubai and the UAE, covering AV design, installation, programming and maintenance for modern workspaces, meeting rooms, learning environments and enterprise communication.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses in Dubai and the UAE",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Audio Video Services and Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AV Consulting & Design",
              description:
                "We assess your space, usage, and equipment needs to create practical AV designs that support communication, collaboration, and daily operations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AV Integration & Installation",
              description:
                "Professional installation connects displays, audio, conferencing and control systems for dependable day-to-day operation.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AV Programming",
              description:
                "Programmed control systems simplify device management, automate routine functions and give users straightforward control over connected equipment.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AV Annual Maintenance Contract (AMC)",
              description:
                "Scheduled maintenance, firmware updates and fault response that keep your audiovisual systems working reliably after installation.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Meeting Room Solutions",
              description:
                "Modern meeting spaces for smarter teamwork and better communication.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Executive Boardrooms",
              description:
                "Integrated AV for meetings, presentations and decisions.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Video Conferencing",
              description:
                "Cameras, audio and platforms for connected hybrid meetings.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Wireless Presentation",
              description:
                "Cable-free screen sharing from any laptop or phone.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Interactive Displays",
              description:
                "Touch displays for collaboration, teaching and presentations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Room Booking & Scheduling",
              description:
                "Panels and software to book and manage meeting spaces.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "LED & LCD Video Walls",
              description:
                "Large-format LED and LCD displays for high-impact visuals and live data.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Signage",
              description:
                "Screens for promotions, announcements and real-time updates.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Kiosks",
              description:
                "Self-service touch kiosks for wayfinding and information.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "IPTV",
              description:
                "Live TV and video channels delivered over your network.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Professional Audio & PA Systems",
              description: "Speech, music and announcements across every zone.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Background Music (BGM)",
              description:
                "Zoned background music for offices, retail and hospitality.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AV Control & Room Automation",
              description:
                "One-touch control of displays, audio, lighting and blinds.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Room Acoustics & Sound Masking",
              description:
                "Less echo and better speech privacy for offices and meeting rooms.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Auditoriums",
              description:
                "Dynamic audio-video setups for presentations and live events.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ballrooms",
              description:
                "Flexible AV for events, banquets and divisible halls.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Town Halls",
              description:
                "Clear audio, displays and streaming for all-hands meetings.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Smart Classrooms",
              description:
                "Technology-driven classrooms for interactive learning.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Podcast Studios",
              description:
                "Recording, mixing and camera setups for audio and video podcasts.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Command & Control Centers",
              description:
                "Video walls and control for round-the-clock operations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Crisis Rooms",
              description:
                "Shared situational views for fast, coordinated decisions.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Experience Centers",
              description:
                "Displays and content spaces that showcase your brand.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Immersive Rooms",
              description:
                "Wraparound visuals and audio for immersive experiences.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Projection Mapping",
              description:
                "Projected content mapped onto buildings, stages and objects.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Home Cinemas",
              description:
                "Private cinema rooms with projection and surround sound.",
            },
          },
        ],
      },
    },
  ] as Record<string, unknown>[],
};
