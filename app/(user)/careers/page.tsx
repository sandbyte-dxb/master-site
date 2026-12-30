import { connection } from "next/server";
import Index from "@/app/components/Careers/Index";
import { careersMetadata } from "@/app/components/Careers/seo";
import { getPublishedCareers } from "@/app/lib/careers";

export const generateMetadata = careersMetadata;

export default async function Page() {
  // Read the jobs on every request, so publishing or closing one in the admin shows at once.
  await connection();
  const careers = await getPublishedCareers();
  return <Index careers={careers} />;
}
