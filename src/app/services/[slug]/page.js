import ServiceDetailView from "@/components/ServiceDetailView";
import { SERVICES_CATALOG } from "@/data/services";
import { permanentRedirect } from "next/navigation";

export function generateStaticParams() {
  return SERVICES_CATALOG.map((service) => ({ slug: service.slug }));
}

export default async function LegacyServicePage({ params }) {
  const { slug } = await params;
  permanentRedirect(`/service/${slug}`);
}
