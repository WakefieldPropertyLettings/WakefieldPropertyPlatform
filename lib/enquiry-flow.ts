export type EnquiryProperty = {
  id: number;
  title: string | null;
  location: string | null;
  postcode: string | null;
  status: "available" | "reserved";
};

export function enquiryPropertyLabel(property: EnquiryProperty) {
  return [property.title || `Property WPL-${property.id}`, property.location,
    property.postcode, property.status === "reserved" ? "Reserved" : null]
    .filter(Boolean).join(" — ");
}

export function enquiryUrl(propertyId?: string | null) {
  return propertyId && /^[1-9]\d*$/.test(propertyId)
    ? `/eligibility?propertyId=${encodeURIComponent(propertyId)}`
    : "/eligibility";
}
