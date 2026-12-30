import HeaderClient from "@/components/HeaderClient";
import { dialDigits } from "@/components/ContactInfo";
import { DEFAULT_PHONE } from "@/lib/enquiry";
import { getContact } from "@/sanity/lib/getContact";

// Pages keep using <Header /> exactly as before. The navigation is a plain list
// of links; "Explore Collections" opens a dropdown whose collections are loaded on first
// hover (see HeaderClient + app/api/collections-menu). The only thing fetched here is the
// phone number for the mobile call button: the same one the Contact Us page shows.
export default async function Header() {
  const contact = await getContact().catch(() => null);
  const digits = dialDigits(contact?.phone?.trim() || DEFAULT_PHONE);

  // No usable number yet: no call button, rather than a broken one
  return <HeaderClient phoneHref={digits ? `tel:+${digits}` : null} />;
}
