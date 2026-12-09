import en from "@/messages/en.json";
import { siteUrl } from "@/lib/seo";
import { getPublishedLandingPages } from "@/lib/generated-landing-pages";

export const dynamic = "force-dynamic";

export async function GET() {
  const { profile, home } = en;
  const services = Object.values(home.services)
    .map((s) => `- ${s.title}: ${s.description}`)
    .join("\n");
  const faq = home.faq.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n");
  const publishedLandingPages = await getPublishedLandingPages().catch(() => []);
  const landingPageLines = publishedLandingPages
    .map((page) => {
      const pageLocale = page.locale || "fr";
      const typeLabel =
        page.pageType === "role" ? "Role" : page.pageType === "article" ? "Article" : "Service";
      const locationPart = page.location ? ` — ${page.location}` : "";
      return `- [${page.title} (${pageLocale.toUpperCase()} · ${typeLabel})](${siteUrl}/${pageLocale}/article/${page.slug}): ${page.keyword}${locationPart}`;
    })
    .join("\n");

  const body = `# Yelmouss

> ${profile.name} (${profile.displayName}) is a ${profile.role} based in ${profile.location}. He designs and builds custom software for web, mobile and desktop, alongside web platforms, for clients in Morocco and abroad. Content is available in French, English and Italian.

## Pages
- [Home (French)](${siteUrl}/fr): Services, approach, projects, stack and FAQ
- [Home (English)](${siteUrl}/en): Services, approach, projects, stack and FAQ
- [Home (Italian)](${siteUrl}/it): Services, approach, projects, stack and FAQ
- [About](${siteUrl}/en/about): Experience, certifications and technology stack
- [Contact](${siteUrl}/en/contact): Project inquiries
- [Site map](${siteUrl}/fr/plan-du-site): Full directory of pages, services and local pages
- [Custom applications](${siteUrl}/fr/applications-sur-mesure)
- [Web platforms](${siteUrl}/fr/plateformes-web)
- [Mobile applications](${siteUrl}/fr/application-mobile)
- [Desktop applications](${siteUrl}/fr/application-desktop)
${landingPageLines ? `\n## Local & specialized landing pages\n${landingPageLines}\n` : ""}
## Services
${services}

## Key facts
- Name: ${profile.name}
- Role: ${profile.role}
- Location: ${profile.location}
- Availability: ${profile.availability}
- Email: ${profile.email}
- Languages: French, English, Italian
- Main technologies: Next.js, React, Node.js, Express, MongoDB, MySQL, PHP, Laravel, Tailwind CSS, Material UI

## FAQ
${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache, max-age=0" },
  });
}
