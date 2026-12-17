import { contact, site } from "@/data/site";
import { contactFaqs } from "@/data/pages";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock } from "@/components/page/Blocks";
import { Contact } from "@/components/sections/Contact";

const path = "/contact/";
const description =
  "Contact Nicemon Jose, SEO expert in Kerala, for SEO, AEO, GEO and Google Ads projects. Email contact@nicemonjose.com or WhatsApp +91 85906 51594.";

export const metadata = pageMeta({ title: "Contact: Hire an SEO Expert in Kerala", description, path });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "ContactPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: "Contact Nicemon Jose",
            description,
            isPartOf: websiteRef,
            about: personRef,
            inLanguage: "en-IN",
          },
          breadcrumbLd([["Contact", path]]),
        ]}
      />
      <PageHero
        crumbs={[["Contact", path]]}
        eyebrow="Contact"
        title="Let’s talk about *your search growth*"
        lede="Tell me about your website and what you need help with. I usually reply the same day, by email or WhatsApp, and work with businesses across India, the UAE and Qatar."
        meta={
          <ul className="page-quick">
            <li><span>Email</span><a href={`mailto:${contact.email}`} data-cursor="Write">{contact.email}</a></li>
            <li><span>WhatsApp</span><a href={contact.whatsappAudit} target="_blank" rel="noopener" data-cursor="Chat">{contact.phoneDisplay}</a></li>
            <li><span>Based in</span>{contact.location}</li>
          </ul>
        }
      />
      <Contact eyebrow="Enquiry" />
      <FaqBlock items={contactFaqs} title="Before you *get in touch*" />
    </>
  );
}
