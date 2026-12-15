import HeaderClient from "@/components/HeaderClient";

// Pages keep using <Header /> exactly as before. The navigation is a plain list
// of links; "Explore Collections" opens a dropdown whose collections are loaded on first
// hover (see HeaderClient + app/api/collections-menu), so nothing is fetched here.
export default function Header() {
  return <HeaderClient />;
}
