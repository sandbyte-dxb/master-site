// Service schema for /room-booking-scheduling-solutions-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Our Solutions" cards, the left column then the right.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { solutionsData } from "./data";

export const roomBookingService = serviceSchema({
  path: "/room-booking-scheduling-solutions-dubai",
  name: "Room Booking and Scheduling Solutions in Dubai",
  alternateName: "Meeting Room Booking System",
  serviceType: "Room Booking System Installation",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs meeting room booking and scheduling systems in the UAE, connecting door panels, desks and wayfinding displays to the calendar platform an organization already uses.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Room Booking and Scheduling Services",
    offers: offersFrom([...solutionsData.leftItems, ...solutionsData.rightItems], (c) => c.title, (c) => c.description),
  },
});

export const roomBookingServiceJsonLd = () =>
  JSON.stringify(roomBookingService).replace(/</g, "\\u003c");
