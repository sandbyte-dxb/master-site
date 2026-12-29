import { portfolioFormatted } from "@/app/components/common/data";

// Fixed text for the careers pages. The jobs themselves come from the admin
// Careers page (published jobs only), see app/lib/careers.ts.

const IMG = "/assets/images/careers";

export const CAREERS_EMAIL = "careers@gs-it.ae";

export const seo = {
  title: "Careers at GS IT | IT & AV Jobs in Dubai",
  description:
    "Join GS IT in Dubai. See current openings in IT and AV sales, engineering and delivery, and send us your CV.",
  url: "https://www.gs-it.ae/careers",
  image: `${IMG}/banner.jpeg`,
};

export const heroData = {
  tag: "Careers at GS IT",
  heading: "Work with GS IT. \n Join our team in Dubai.",
  highlightLast: 5,
  description:
    "Our engineers, consultants and sales team deliver IT, AV, cloud and security projects for businesses across the UAE. See the current openings below.",
  cta: "See open roles",
  ctaHref: "#open-roles",
  image: `${IMG}/banner.webp`,
  imageAlt: "GS IT engineers at work in the Dubai office",
};

export const openingsData = {
  tag: "Open roles",
  heading: "Current openings at GS IT",
  highlightLast: 2,
  subhead:
    "Browse our open positions by team. Open a role to read the full description and apply with your CV.",
  emptyText: "We have no openings right now, but we still read every CV we receive.",
};

export const noRoleData = {
  title: "No role that fits?",
  description: "Send us your CV and we'll contact you if a suitable role opens.",
  email: CAREERS_EMAIL,
};

export const whyData = {
  tag: "Why GS IT",
  heading: "Why build your career at GS IT",
  highlightLast: 2,
  subhead: "Work with specialists across IT, AV, cloud and security on projects for businesses throughout the UAE.",
  cards: [
    {
      title: "Work Across Technologies",
      text: "Our projects cover IT infrastructure, audio visual, cloud, cybersecurity and ELV, so you see how the systems fit together.",
    },
    {
      title: "Learn from Specialists",
      text: `You'll work alongside ${portfolioFormatted.employees}+ people with experience in design, installation, support and sales.`,
    },
    {
      title: "Projects You Can See",
      text: "From meeting rooms to full office networks, you'll help deliver systems that people use every day.",
    },
    {
      title: "An Established Company",
      text: `GS IT has worked in the UAE since 2013 and serves ${portfolioFormatted.clients}+ clients.`,
    },
  ],
  image: `${IMG}/team.jpeg`,
  imageAlt: "Audience at a GS IT event",
};

// Job detail page
export const detailData = {
  tag: "Careers at GS IT",
  descriptionHeading: "Job description",
  summaryHeading: "About the role",
  responsibilitiesHeading: "Key responsibilities",
  defaultNote: "NB: Apply if this description matches your experience.",
  backLabel: "All open roles",
  backgroundImage: `${IMG}/creer-details-banner.jpeg`,
};

// Shown in place of the application form when the admin sets a job to Closed.
export const closedData = {
  badge: "Role closed",
  heading: "This role is no longer open",
  description: "We are not taking applications for this role. See our current openings, or send us your CV for future roles.",
  openRolesText: "See open roles",
  openRolesHref: "/careers#open-roles",
};

export const applyData = {
  jobTypeLabel: "Job type",
  locationLabel: "Location",
  heading: "Apply for this role",
  subhead: "Send us your details and CV.",
  fileHint: "PDF or Word document, up to 4 MB",
  submitText: "Apply Now",
  afterText: "Thank you for your interest. If your experience matches the role, our hiring team will be in touch.",
};
