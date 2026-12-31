// Visible content of /privacy-policy, word for word from the legal pages handoff. SEO is in ../seo/privacy-policy.seo.ts.
// Text may hold [link text](address) and **bold**; see ../Sections/RichText.tsx.
// "updated" is the date shown on the page and in the schema (dateModified). Change it only when the text changes.
import { contactData } from "@/app/components/common/data";
import type { PolicyPageData } from "../types";
import { addressEmailPhone, companyName } from "./contactDetails";

export const data: PolicyPageData = {
  hero: {
    tag: "Your data",
    heading: "GS IT Privacy Policy",
    highlightLast: 2,
    lead: "This privacy policy explains what personal data GS IT collects from customers and website visitors in the UAE, what we do with it, where it is stored and who else sees it. It also tells you how to get a copy, correct it or have it deleted.",
    updated: { date: "2026-12-31", label: "December 31, 2026" },
    glance: [
      { title: "What we collect", text: "The details you send us, records of our work for you, and data about how you use the website." },
      { title: "Why we use it", text: "To answer enquiries, deliver and support our services, and improve the website." },
      { title: "Where it is stored", text: "Mainly in Zoho and Microsoft 365. Both may hold data outside the UAE." },
      { title: "What you can do", text: `Ask for a copy, a correction or deletion by writing to [${contactData.email}](${contactData.emailHref}).` },
    ],
  },
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      blocks: [
        { p: "GS IT (Global Surf IT Infrastructure) is an IT services company based in Dubai. In this policy, “we” and “us” mean GS IT. “Personal data” means any information that identifies you or could be used to identify you." },
        { p: "We decide how the personal data described here is used, so we are responsible for it. The main law that applies is the UAE's [Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data](https://uaelegislation.gov.ae/en/legislations/1972)." },
        { h3: "When we work inside a customer's systems" },
        { p: "Our engineers may come across personal data held in a customer's own systems, such as mailboxes, servers or CCTV recordings. That data belongs to the customer's business. We handle it on the customer's instructions and under our contract with them. If your question is about data an employer or another company holds on you, contact that company first." },
      ],
    },
    {
      id: "data-we-collect",
      heading: "Data we collect",
      blocks: [
        { h3: "When you contact us" },
        { p: "Our website forms ask for your name, email address, phone number, company and the service you need, plus any message you write. The form also records the page you came from and, if you clicked one of our Google ads, an ad click reference. If you call, email, use the website chat or message us on WhatsApp, we receive your contact details and what you tell us." },
        { h3: "When you become a customer" },
        {
          list: [
            "Names, job titles and contact details of the people we deal with at your company",
            "Site addresses, quotations, contracts, invoices and payment records",
            "Support requests, along with the emails and notes that go with them",
          ],
        },
        { h3: "When you visit the website" },
        { p: "We collect your IP address, browser, device type, the pages you view and how long you stay. Some tools also record clicks, scrolling and mouse movement. [Cookies and tracking](#cookies) lists each one." },
        { h3: "When you apply for a job" },
        { p: "We receive your CV, your contact details and anything else you choose to include." },
        { note: "Please don't send passwords, bank card numbers or health information through our website forms, chat or WhatsApp. We don't need them to answer an enquiry." },
      ],
    },
    {
      id: "how-we-use-data",
      heading: "How we use your data",
      blocks: [
        { p: "UAE law allows us to use personal data with your consent, or without it in certain cases, such as carrying out a contract with you. The table shows the reason for each use when you deal with us directly. For website analytics and advertising, see [Cookies and tracking](#cookies)." },
        {
          table: {
            columns: ["What we do", "Data involved", "Why we are allowed to"],
            mobileLabels: ["Data", "Reason"],
            rows: [
              [
                "Answer your enquiry and prepare a quotation",
                "Contact details, company, message",
                "You asked us to, before a possible contract",
              ],
              [
                "Deliver, support and invoice our services",
                "Customer contacts, site details, support and billing records",
                "Our contract with you or your company",
              ],
              [
                "Keep accounting and other records the law requires",
                "Contracts, invoices, payment records",
                "Legal obligation",
              ],
              ["Send marketing emails", "Name, email address", "Your consent, which you can withdraw at any time"],
              [
                "Consider your job application",
                "CV and contact details",
                "You asked us to, before a possible employment contract",
              ],
              ["Bring or defend a legal claim", "Whatever records the claim needs", "Protecting legal rights"],
            ],
          },
        },
      ],
    },
    {
      id: "cookies",
      heading: "Cookies and tracking",
      blocks: [
        { p: "Cookies are small files a website saves in your browser. Our website uses them for security checks, analytics, advertising and chat. The tools below start when a page loads. You can block or delete their cookies at any time, as explained under the table." },
        {
          table: {
            columns: ["Tool", "What it does here", "Cookies"],
            mobileLabels: ["Purpose", "Cookies"],
            rows: [
              ["Google reCAPTCHA", "Checks that a form is sent by a person and not a bot", "Set by Google"],
              ["Google Analytics", "Counts visits and shows which pages people use", "_ga, _ga_*, _gid, _gat_*"],
              [
                "Microsoft Clarity",
                "Shows how visitors use a page through heatmaps and session replays, which record clicks, scrolling and mouse movement",
                "_clck, _clsk",
              ],
              [
                "Google Ads",
                "Measures enquiries that come from our ads, and can show our ads to people who have visited the site",
                "_gcl_au, and others set by Google",
              ],
              [
                "LinkedIn Insight Tag",
                "Measures our LinkedIn ads, and can show them to people who have visited the site",
                "Set by LinkedIn",
              ],
              ["Zoho SalesIQ", "Runs the website chat and recognizes returning visitors", "*_zldp, *_zldt"],
            ],
          },
        },
        { p: "Our contact page also shows a Google map, which sends your IP address to Google when it loads." },
        { p: "These companies receive the data their tools collect and handle it under their own policies: [Google](https://policies.google.com/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement), [LinkedIn](https://www.linkedin.com/legal/privacy-policy) and [Zoho](https://www.zoho.com/privacy.html)." },
        { h3: "How to block or delete cookies" },
        {
          list: [
            "**All cookies:** use your browser settings to block them or delete the ones already saved. If you block them all, our forms and chat may stop working, but you can still email or call us.",
            "**Google Analytics:** install Google's [opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).",
            "**Google ads:** change what you see in [My Ad Center](https://myadcenter.google.com/).",
          ],
        },
        { p: `You can also object to our use of your data for advertising by writing to [${contactData.email}](${contactData.emailHref}?subject=Privacy%20request).` },
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      blocks: [
        { p: "We may share personal data in these cases:" },
        {
          list: [
            "**Companies that run our systems.** Zoho provides our customer records, website forms and chat. Microsoft provides our email and documents. The website tools listed above receive usage data.",
            "**WhatsApp.** If you message us there, WhatsApp handles your phone number and message data under its [own privacy policy](https://www.whatsapp.com/legal/privacy-policy). You can use email or phone instead.",
            "**Suppliers, when your order needs it.** We may give a supplier the details it needs to complete your order, such as a license that must be registered in your name.",
            "**Companies in our group.** Affiliates and group companies may deliver part of a service. They receive the customer details they need to do that work.",
            "**Advisers.** Auditors, lawyers and insurers may see records that relate to the work they do for us.",
            "**Authorities.** We disclose data when UAE law, a court or a government body requires it.",
            "**A buyer or merger partner.** If GS IT or part of it is sold or merged, customer records may move to the new owner. We will tell you before a different privacy policy applies to your data.",
          ],
        },
      ],
    },
    {
      id: "storage",
      heading: "Where it is stored",
      blocks: [
        { p: "We keep enquiries and customer records mainly in Zoho, and our email and documents in Microsoft 365. Both are cloud services run from data centers in several countries, so your data may be stored or processed outside the UAE. Google and LinkedIn may also process website data abroad, and WhatsApp may do the same with messages you send us there." },
        { p: "Some of those countries have different data protection laws from the UAE. UAE law sets rules for sending personal data abroad, and those rules apply to these transfers." },
        { p: `You can ask us where your data is held by writing to [${contactData.email}](${contactData.emailHref}).` },
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      blocks: [
        { p: "We don't apply one fixed period to everything. We keep personal data for as long as we need it for the purpose we collected it, and then delete it or remove the details that identify you. These points decide how long that is:" },
        {
          list: [
            "**Enquiries:** whether we are still discussing the project with you",
            "**Customer records:** the length of our contract, plus any warranty or support that continues after it",
            "**Invoices and accounts:** the period UAE tax and company law requires",
            "**Marketing contacts:** until you unsubscribe. We then keep your email address only to make sure we don't write to you again",
            "**Job applications:** whether the role, or a similar one, is still open",
            "**Disputes:** until any claim is settled and can no longer be raised",
          ],
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        { p: "We use technical and organizational measures to protect personal data against loss, misuse and unauthorized access. No website, email or storage system is completely secure, so we can't guarantee that a breach will never happen." },
        { p: "If a breach affects the privacy or confidentiality of your data, we will tell you and notify the UAE data protection authority as the law requires." },
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      blocks: [
        { p: "Under UAE law, and with some exceptions, you can ask us to:" },
        {
          list: [
            "**Tell you** what personal data we hold, why we use it and who has received it",
            "**Send you a copy** of data you gave us in a format a computer can read, or transfer it to another company where that is technically possible",
            "**Correct** data that is wrong or incomplete",
            "**Delete** data we no longer need, or that we used with a consent you have now withdrawn",
            "**Restrict or stop** our use of it, for example while we check whether it is accurate",
            "**Review** a decision made only by automated means, if it seriously affects you",
          ],
        },
        { p: "You can withdraw your consent at any time. That doesn't affect what we did with your data before you withdrew it." },
        { h3: "How to make a request" },
        { p: `Email [${contactData.email}](${contactData.emailHref}?subject=Privacy%20request) with the subject “Privacy request” and tell us what you need. There is no charge. We may ask you to confirm who you are, so that we don't give your data to someone else. If we can't do what you ask, for example because the law requires us to keep a record, we will explain why.` },
        { h3: "If you are not satisfied" },
        { p: "Please tell us first so we can try to put it right. You can also complain to the UAE Data Office, or to any authority that takes over its role." },
      ],
    },
    {
      id: "marketing",
      heading: "Marketing emails",
      blocks: [
        { p: "We send marketing emails about our services only to people who have agreed to receive them. Becoming a customer or sending us an enquiry does not sign you up." },
        { p: `You can stop them at any time. Write to [${contactData.email}](${contactData.emailHref}?subject=Unsubscribe) or use the unsubscribe link if the email has one. You will still get messages about your own project, contract or support request.` },
      ],
    },
    {
      id: "other-websites",
      heading: "Links to other websites",
      blocks: [
        { p: "We link to other websites, such as our technology partners and social media pages. They have their own privacy policies, and this one doesn't cover them." },
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        { p: "We will update this page when the way we handle data changes, or when the law does. The date at the top shows the latest version. If a change affects how we use data we already hold about you, we will let you know by email or with a notice on the website." },
      ],
    },
  ],
  contact: {
    tag: "Contact",
    heading: "Questions About Your Data?",
    highlightLast: 2,
    text: "Write to us to ask about this policy or make a privacy request. For anything about a project or a service, use our contact page.",
    buttons: [
      { text: "Email a privacy request", href: `${contactData.emailHref}?subject=Privacy%20request` },
      { text: "Go to the contact page", href: "/contact-it-services-dubai" },
    ],
    details: [
      { title: "Company", text: companyName },
      ...addressEmailPhone,
    ],
  },
};
