import { contactData, portfolioData } from "@/app/components/common/data";
import { CAREERS_EMAIL } from "@/app/components/Careers/data";

// Contact page (/contact-it-services-dubai). Phone and the main email come from the shared contactData,
// the careers email from the careers pages.

export const PAGE_PATH = "/contact-it-services-dubai";

// Visible content only: head tags are in ./seo.ts

export const intro = {
  heading: "Contact GS IT\n in Dubai", // two lines, each with the blue gradient
  text: "New office, a network that keeps dropping, or a system we already run for you: one message reaches the right GS IT team in Dubai, and a specialist calls you back.",
  phone: { label: "Phone", number: contactData.phone, href: contactData.phoneHref },
  emails: [
    { label: "New enquiries", email: contactData.email },
    { label: "Existing clients", email: "support@gs-it.ae" },
    { label: "Careers", email: CAREERS_EMAIL },
  ],
  hours: {
    title: "Working Hours",
    items: contactData.workingHours, // shared with the footer
  },
};

export const formCopy = {
  messagePlaceholder: "Tell us what you need: sites, users, systems or products",
  submit: "Send Enquiry",
  nextTitle: "What happens next",
  steps: ["We route your message.", "A specialist calls you.", "Together, we confirm next steps."],
};

// Place from https://maps.app.goo.gl/m5ho5BUsLpRtA3r48
const MAP_QUERY = "GS IT (Global Surf IT Infrastructure)";
const MAP_LATLNG = "25.1177885,55.3906747";

export const office = {
  heading: "Visit our",
  highlight: "Dubai office",
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&ll=${MAP_LATLNG}&z=18&output=embed`,
  label: "Office",
  address: ["901, SIT Tower,", "Dubai Silicon Oasis", "P.O. Box 13653, Dubai, UAE."],
  note: "Visiting? Call ahead so the right specialist is free to meet you.",
  stats: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating", google: true },
    { value: "98%", label: "Client Retention" },
  ],
};
 
