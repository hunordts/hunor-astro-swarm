import { faqs, proofPoints, services, site, workExamples } from "@/data/site";

/**
 * Content adapter
 * ---------------
 * This is the only module pages/components should use for content.
 *
 * Today: returns local data from `src/data/site.ts`.
 * Later: replace these functions with CMS/API calls (fetch, GraphQL, SDK, etc.)
 * without touching page templates.
 *
 * Keep the returned shapes stable so the UI stays dumb and reusable.
 */

export type SiteContent = typeof site;
export type ServiceContent = (typeof services)[number];
export type FaqContent = (typeof faqs)[number];

export async function getSite(): Promise<SiteContent> {
  return site;
}

export async function getServices(): Promise<ServiceContent[]> {
  return services;
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceContent | undefined> {
  return services.find((service) => service.slug === slug);
}

export async function getProofPoints() {
  return proofPoints;
}

export async function getWorkExamples() {
  return workExamples;
}

export async function getFaqs(): Promise<FaqContent[]> {
  return faqs;
}

/*
Example headless swap (pseudo-code):

export async function getServices() {
  const res = await fetch(`${import.meta.env.CMS_API_URL}/services`, {
    headers: { Authorization: `Bearer ${import.meta.env.CMS_API_TOKEN}` }
  });
  if (!res.ok) throw new Error("Failed to load services");
  return (await res.json()) as ServiceContent[];
}
*/
