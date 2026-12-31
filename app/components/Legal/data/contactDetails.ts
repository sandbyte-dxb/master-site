import { contactData } from "@/app/components/common/data";
import type { TitledText } from "../types";

// GS IT contact details on the legal pages, from the shared contactData (common/data.ts): change them there.
const [company, ...address] = contactData.address;

export const companyName = company;

export const addressEmailPhone: TitledText[] = [
  { title: "Address", text: address.join(", ") },
  { title: "Email", text: `[${contactData.email}](${contactData.emailHref})` },
  { title: "Phone", text: `[${contactData.phone}](${contactData.phoneHref}), ${contactData.officeHours}` },
];
