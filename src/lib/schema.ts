import { site, contact, faqs } from "@/data/site";

const u = site.url;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${u}/#website`,
      url: `${u}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${u}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${u}/#profilepage`,
      url: `${u}/`,
      name: site.title,
      isPartOf: { "@id": `${u}/#website` },
      mainEntity: { "@id": `${u}/#person` },
      primaryImageOfPage: { "@id": `${u}/#headshot` },
      inLanguage: "en-IN",
      dateModified: site.updated,
    },
    {
      "@type": "Person",
      "@id": `${u}/#person`,
      name: "Nicemon Jose",
      givenName: "Nicemon",
      familyName: "Jose",
      url: `${u}/`,
      image: {
        "@type": "ImageObject",
        "@id": `${u}/#headshot`,
        url: `${u}/images/nicemon-jose.jpg`,
        width: 900,
        height: 1200,
        caption: "Nicemon Jose, SEO, AEO and GEO expert in Kerala",
      },
      jobTitle: "SEO Team Lead",
      description:
        "Nicemon Jose is an SEO, AEO and GEO specialist based in Kottayam, Kerala, India, and the SEO Team Lead at WebCastle Media Pvt Ltd in Kochi. He has 7+ years of SEO experience and has delivered 60+ projects for brands in India, the UAE and Qatar.",
      worksFor: { "@id": `${u}/#webcastle-media` },
      address: { "@type": "PostalAddress", addressLocality: "Kottayam", addressRegion: "Kerala", addressCountry: "IN" },
      email: `mailto:${contact.email}`,
      telephone: contact.phoneSchema,
      knowsLanguage: ["English", "Malayalam", "Tamil"],
      knowsAbout: [
        "Search engine optimization", "Technical SEO", "Answer engine optimization", "Generative engine optimization",
        "Entity SEO", "Local SEO", "Ecommerce SEO", "Schema markup", "Topical authority", "E-E-A-T", "Google Ads",
        "Google Search Console", "Google Analytics 4",
      ],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "B.Sc. Electronics", credentialCategory: "degree" },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Digital marketing certification",
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: "Digital Skill Master" },
        },
      ],
      sameAs: contact.sameAs,
    },
    {
      "@type": "Organization",
      "@id": `${u}/#webcastle-media`,
      name: "WebCastle Media Pvt Ltd",
      url: "https://webcastle.in/",
      address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN" },
    },
    {
      "@type": "FAQPage",
      "@id": `${u}/#faq`,
      url: `${u}/#faq`,
      isPartOf: { "@id": `${u}/#website` },
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};
