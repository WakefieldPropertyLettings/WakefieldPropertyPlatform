import EligibilityEnquiryForm from "./EligibilityEnquiryForm";
import { createClient } from "@/lib/supabase/server";
import type { EnquiryProperty } from "@/lib/enquiry-flow";

export const dynamic = "force-dynamic";

export default async function EligibilityPage({ searchParams }: {
  searchParams: Promise<{ propertyId?: string }>;
}) {
  const { propertyId } = await searchParams;
  const supabase = await createClient();
  const { data, error } = await supabase.from("public_property_listings")
    .select("id,title,location,postcode,status")
    .order("id", { ascending: false });
  const properties = error ? [] : (data as EnquiryProperty[] | null) ?? [];
  const verifiedId = properties.find(property => String(property.id) === propertyId)?.id;
  const notice = error ? "Property choices could not be loaded. You can send a general enquiry or refresh to choose a property."
    : propertyId && !verifiedId ? "That property is not currently available to enquire about. Choose another property or send a general enquiry." : undefined;
  return <EligibilityEnquiryForm propertyId={verifiedId ? String(verifiedId) : undefined} properties={properties} propertyNotice={notice} />;
}
