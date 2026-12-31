// Visible content of /terms-of-use, word for word from the legal pages handoff. SEO is in ../seo/terms-of-use.seo.ts.
// Text may hold [link text](address) and **bold**; see ../Sections/RichText.tsx.
// "updated" is the date shown on the page and in the schema (dateModified). Change it only when the text changes.
import { contactData } from "@/app/components/common/data";
import type { PolicyPageData } from "../types";
import { addressEmailPhone, companyName } from "./contactDetails";

export const data: PolicyPageData = {
  hero: {
    tag: "Website terms",
    heading: "GS IT Terms of Use",
    highlightLast: 3,
    lead: "These terms of use set the rules for the GS IT website. They explain what you may do with our content, what the information on the site does and doesn't promise, and where our liability ends under UAE law.",
    updated: { date: "2026-12-30", label: "December 30, 2026" },
    glance: [
      { title: "Using the site", text: "Browse, share links and contact us. Don't attack, scrape or misuse the website." },
      { title: "Our content", text: "Save copies for your own use. Ask us before you republish anything." },
      { title: "Information", text: "Pages give general information. Your written quotation confirms the details." },
      { title: "Liability", text: "We limit it for website use, but only as far as UAE law allows." },
    ],
  },
  sections: [
    {
      id: "about",
      heading: "About these terms",
      blocks: [
        { p: "These terms of use are between you and GS IT (Global Surf IT Infrastructure), an IT services company based in Dubai. “We” and “us” mean GS IT. “Website” means gs-it.ae and all its pages." },
        { p: "By using the website, you accept these terms. If you use it for your employer, you accept them on the employer's behalf too. If you don't agree, please don't use the website." },
        { h3: "Our services have their own contracts" },
        { p: "These terms cover the website only. Products and services we supply are covered by the quotation, agreement or annual maintenance contract you sign with us. If that contract and these terms say different things, the contract applies." },
      ],
    },
    {
      id: "website-use",
      heading: "Using the website",
      blocks: [
        { p: "You may use the website to learn about our products and services and to contact us. You must not:" },
        {
          list: [
            "Break UAE law, or infringe someone else's rights",
            "Try to get into any part of the website, server or network that isn't open to the public",
            "Send viruses or other harmful code, or overload the website",
            "Test the website for security weaknesses without our written permission",
            "Copy pages in bulk with bots, scrapers or similar tools. Search engines that follow our robots.txt file are welcome",
            "Pretend to be another person or company, or send false details through our forms, chat or WhatsApp",
            "Use the website to send spam",
          ],
        },
        { p: "We may block access for anyone who breaks these rules, and report illegal activity to the authorities." },
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property",
      blocks: [
        { p: "We own the content on this website or have permission to use it. That includes the text, graphics, page designs, photos, videos, downloads and code. Copyright and trademark laws in the UAE and other countries protect it." },
        { h3: "What you may do" },
        {
          list: [
            "View pages, and print or save copies for your own use or for use inside your company",
            "Share a link to any page",
            "Quote a short extract, as long as you name GS IT and link to the page",
          ],
        },
        { h3: "What needs our written permission" },
        {
          list: [
            "Republishing, selling or adapting our content",
            "Using our content or designs on another website or in a proposal, tender or advertisement",
            "Using the GS IT name or logo, except to refer to us truthfully",
          ],
        },
        { h3: "Other companies' brands" },
        { p: "Product names, logos and images of the brands we supply belong to their owners. We show them to identify the products. They remain the owners' property, and only the owners can give you permission to use them." },
        { h3: "If you think we have used your work" },
        { p: `Email [${contactData.email}](${contactData.emailHref}?subject=Copyright) with the page address, a description of your work and proof that you own it. We will look into it and remove the content if it shouldn't be there.` },
      ],
    },
    {
      id: "what-you-send",
      heading: "What you send us",
      blocks: [
        { p: "Please make sure the details you send are correct and that you have the right to share them. Don't send confidential documents, passwords or network details through our forms or chat. If a project needs them, ask us for a safer way to share them first." },
        { p: "Sending an enquiry doesn't create a contract, and neither does a reply in chat or on WhatsApp. A contract starts only when both sides accept a written quotation or sign an agreement." },
        { p: "Our [privacy policy](/privacy-policy) explains how we handle your personal data." },
      ],
    },
    {
      id: "disclaimers",
      heading: "Disclaimers",
      blocks: [
        { h3: "General information" },
        { p: "The website gives general information. It isn't technical, security, legal or compliance advice for your business. Regulations and technical standards change, so check the current position with us or the relevant authority before you act on anything you read here." },
        { h3: "Products and availability" },
        { p: "Specifications, features and images come from manufacturers and can change without notice. A product on the website is not an offer to sell it, and it may be out of stock or discontinued. Your written quotation confirms the exact model, specification, price and delivery." },
        { h3: "Results" },
        { p: "Examples, reviews and figures on the website describe past work or typical service. Your result depends on your site, systems and contract. Response times and service levels apply only as your contract states them." },
        { h3: "Access and accuracy" },
        { p: "We try to keep the website correct, available and secure, but we provide it as it is. As far as the law allows, we don't promise that it will always be available, free of errors or free of harmful code. We may change or remove any page at any time." },
      ],
    },
    {
      id: "other-websites",
      heading: "Links to other websites",
      blocks: [
        { p: "We link to websites run by manufacturers, partners and others. We don't control them and aren't responsible for their content, security or privacy practices. A link doesn't mean we endorse everything on the site." },
        { p: "You may link to our website if the link is fair and lawful and doesn't suggest a partnership that doesn't exist. Don't display our pages inside a frame on your own site." },
      ],
    },
    {
      id: "liability",
      heading: "Limits on our liability",
      blocks: [
        { p: "The website is free to use. As far as UAE law allows, we are not liable for losses that come from:" },
        {
          list: [
            "Relying on general information on the website without checking it with us",
            "The website being unavailable, slow or changed",
            "Websites, tools or services run by other companies",
            "Events outside our reasonable control, such as internet or power failures",
          ],
        },
        { p: "On the same basis, we are not liable for lost profit, revenue, business or data, or for indirect losses, that result from using the website." },
        { note: "**What these terms do not limit.** Nothing here excludes or reduces liability that UAE law says cannot be excluded or reduced. That includes liability for fraud, gross fault and harmful acts, and any consumer rights you have by law." },
        { p: "Liability for products and services you buy from us is covered by your contract, not by this section." },
      ],
    },
    {
      id: "your-responsibility",
      heading: "Your responsibility to us",
      blocks: [
        { p: "If you break these terms or use the website unlawfully and we suffer a loss as a result, we may claim compensation from you under UAE law." },
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      blocks: [
        { p: "UAE federal law and the laws of the Emirate of Dubai apply to these terms. If there is a problem, please email us first so we can try to settle it. Any dispute we can't settle goes to the Dubai Courts, unless the law gives you the right to go elsewhere." },
        { p: "If a court finds that one part of these terms is not valid, the rest still applies. If we don't enforce a term straight away, we can still do so later." },
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      blocks: [
        { p: "We may update these terms when the website or the law changes. The date at the top shows the latest version. The version on this page when you use the website is the one that applies." },
      ],
    },
  ],
  contact: {
    tag: "Contact",
    heading: "Questions About These Terms?",
    highlightLast: 2,
    text: "Write to us about these terms, or to ask for permission to use our content. For anything about a project or a service, use our contact page.",
    buttons: [
      { text: "Email us about these terms", href: `${contactData.emailHref}?subject=Website%20terms` },
      { text: "Go to the contact page", href: "/contact-it-services-dubai" },
    ],
    details: [
      { title: "Company", text: companyName },
      ...addressEmailPhone,
    ],
  },
};
