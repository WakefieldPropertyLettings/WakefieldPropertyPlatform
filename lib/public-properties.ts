// Keep in sync with supabase/review/property-catalog-stage-a.sql.
export const publicPropertyFields =
  "id,title,location,postcode,price,bedrooms,bathrooms,image,description,deposit,available_from,property_type,furnished,parking,garden,bills_included,pet_friendly,status";

type SearchParams = Record<string, string | string[] | undefined>;
type SearchableProperty = {
  location?: string | null;
  postcode?: string | null;
  property_type?: string | null;
  bedrooms?: number | null;
  price: string | number;
};

function monthlyRent(value: string | number) {
  const text = String(value).trim().replace(/^£\s*/, "").replaceAll(",", "");
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const amount = Number(text);
  return Number.isFinite(amount) ? amount : null;
}

export function publicPropertySearch(params: SearchParams) {
  function value(key: string) {
    return typeof params[key] === "string" ? params[key].trim().toLowerCase() : "";
  }

  const location = value("location");
  const type = value("type");
  const bedroomValue = value("bedrooms");
  const bedrooms = /^[1-4]$/.test(bedroomValue) ? Number(bedroomValue) : null;
  const minimum = monthlyRent(value("minPrice"));
  const maximum = monthlyRent(value("maxPrice"));
  const filterByRent = minimum !== null || maximum !== null;

  return {
    active: Boolean(location || type || bedrooms || filterByRent),
    matches(property: SearchableProperty) {
      const area = [property.location, property.postcode].filter(Boolean).join(" ").toLowerCase();
      if (location && !area.includes(location)) return false;
      if (type && property.property_type?.trim().toLowerCase() !== type) return false;
      if (bedrooms === 4 ? (property.bedrooms ?? 0) < 4 : bedrooms !== null && property.bedrooms !== bedrooms) {
        return false;
      }
      if (!filterByRent) return true;
      const rent = monthlyRent(property.price);
      return rent !== null && rent >= (minimum ?? 0) && rent <= (maximum ?? Infinity);
    },
  };
}
