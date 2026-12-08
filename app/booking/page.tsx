import { redirect } from "next/navigation";
import { enquiryUrl } from "@/lib/enquiry-flow";

export default async function BookingPage({ searchParams }: {
  searchParams: Promise<{ propertyId?: string }>;
}) {
  const params = await searchParams;
  redirect(enquiryUrl(params.propertyId));
}
