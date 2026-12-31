// Visible content of /legal, word for word from the legal pages handoff. SEO is in ../seo/legal.seo.ts.
// Text may hold [link text](address) and **bold**; see ../Sections/RichText.tsx.
import { contactData } from "@/app/components/common/data";
import type { LegalHubData } from "../types";
import { addressEmailPhone, companyName } from "./contactDetails";

export const data: LegalHubData = {
  hero: {
    tag: "Legal",
    heading: "GS IT Legal Information",
    highlightLast: 2,
    lead: "This page brings GS IT's legal information together. Read how we handle personal data, see the rules for using our website, and learn how our IT maintenance agreements work.",
  },
  documents: {
    id: "documents",
    tag: "Documents",
    heading: "Policies and Terms",
    highlightLast: 2,
    items: [
      {
        title: "Privacy Policy",
        text: "What personal data we collect from customers and website visitors, where it is stored, who sees it and how to have it deleted. It also covers cookies and tracking tools.",
        button: { text: "Read the Privacy Policy", href: "/privacy-policy" },
      },
      {
        title: "Terms of Use",
        text: "The rules for using the website, who owns its content, what the information on it does and doesn't promise, and the limits on our liability.",
        button: { text: "Read the Terms of Use", href: "/terms-of-use" },
      },
    ],
  },
  guide: {
    id: "which-applies",
    tag: "Quick guide",
    heading: "Which Document Applies to You?",
    highlightLast: 3,
    blocks: [
      {
        table: {
          columns: ["Your situation", "Where to look"],
          rows: [
            [
              "You want to know which cookies we use or how to block them",
              "[Privacy Policy: Cookies and tracking](/privacy-policy#cookies)",
            ],
            [
              "You want a copy of your data, or want it corrected or deleted",
              "[Privacy Policy: Your rights](/privacy-policy#your-rights)",
            ],
            [
              "You want to stop marketing emails",
              "[Privacy Policy: Marketing emails](/privacy-policy#marketing)",
            ],
            [
              "You want to reuse our text, images or logo",
              "[Terms of Use: Intellectual property](/terms-of-use#intellectual-property)",
            ],
            [
              "You found a product or specification on the website",
              "[Terms of Use: Disclaimers](/terms-of-use#disclaimers)",
            ],
            [
              "You bought a product or have a project or maintenance contract with us",
              "Your signed quotation or contract. If it differs from the website terms, the contract applies. For IT maintenance, see [how our AMC agreements work](#service-agreements).",
            ],
          ],
        },
      },
    ],
  },
  agreements: {
    id: "service-agreements",
    tag: "Service agreements",
    heading: "How Our IT AMC Agreements Work",
    highlightLast: 2,
    subhead: "When you take an IT annual maintenance contract (AMC), we both sign a service agreement. These are its main points in plain language. It is a summary only, and the agreement you sign is the one that applies.",
    points: [
      { title: "Proposal and agreement", text: "The proposal describes the service and its cost. The agreement sets the terms. If the two differ, the agreement applies." },
      { title: "What is covered", text: "We support the users, devices and systems listed in your agreement. To add more, send us a written request. We check it for technical and security risks, then agree the price with you before any work starts." },
      { title: "Response times", text: "The targets in your agreement are for our first response. The time to fix a problem depends on how complex it is, on other suppliers and on access to your site and systems." },
      { title: "Who does the work", text: "A shared GS IT team supports you, unless your plan names a dedicated engineer. Our affiliates and group companies may deliver part of the service." },
      { title: "Confidentiality", text: "Both sides keep each other's confidential information private during the contract and for two years after it ends. The usual exceptions apply, such as a court order." },
      { title: "Security and backups", text: "We follow reasonable security practices within the agreed scope. You manage user access and passwords. Backup and recovery stay with you unless your agreement includes them in writing." },
      { title: "Parts and warranty", text: "Spare parts and replacement hardware are quoted separately and need your approval. Products we supply carry the manufacturer's warranty." },
      { title: "Disputes", text: "We try to settle any dispute with you first. If we can't agree within 30 days of a dispute notice, either side can go to the Dubai courts. UAE law applies." },
    ],
  },
  laws: {
    id: "laws",
    tag: "UAE law",
    heading: "The Laws Behind These Pages",
    highlightLast: 3,
    blocks: [
      {
        list: [
          "**Personal data:** [Federal Decree-Law No. 45 of 2021](https://uaelegislation.gov.ae/en/legislations/1972)",
          "**Contracts and liability:** [Federal Decree-Law No. 25 of 2025](https://uaelegislation.gov.ae/en/legislations/4011), the Civil Transactions Law",
          "**Copyright:** [Federal Decree-Law No. 38 of 2021](https://uaelegislation.gov.ae/en/legislations/1534)",
        ],
      },
      { p: "The links go to the UAE government's legislation website. This page is a guide and isn't legal advice." },
    ],
  },
  contact: {
    tag: "Contact",
    heading: "Send Us a Legal Question",
    highlightLast: 3,
    text: "Email us and put the topic in the subject line, such as “Privacy request”, “Copyright” or “Contract”. For a new project or a quotation, use our contact page.",
    buttons: [
      { text: "Email a legal question", href: `${contactData.emailHref}?subject=Legal%20question` },
      { text: "Go to the contact page", href: "/contact-it-services-dubai" },
    ],
    details: [
      { title: "Company", text: `${companyName}\nDubai commercial license no. 700814` },
      ...addressEmailPhone,
      { title: "Report misconduct in confidence", text: "[hr@gs-it.ae](mailto:hr@gs-it.ae)" },
    ],
  },
};
