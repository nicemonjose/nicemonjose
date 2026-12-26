/* =====================================================================
   SEO, AEO & GEO packages: the /packages/ page and the packages section
   on the home page both come from this file.
   Edit prices, names and what's included here. Keep straight quotes "
   and the comma after every item.
   A * at the end of a text links to the "Unlimited" note under the table.
   ===================================================================== */

import type { QA } from "@/data/pages";

export type SeoPackage = {
  id: string;
  /** Optional small label above the name. */
  stage?: string;
  name: string;
  tagline: string;
  /** Monthly price in rupees, numbers only (also used for Google's structured data). */
  price: number;
  forWho: string;
  /** Highlight this package as "Most popular". */
  featured?: boolean;
  /** The four points shown on the home page. */
  homePoints: string[];
  /** The four headline figures on the packages page card. */
  limits: { label: string; value: string }[];
  /** Full deliverables, shown as expandable groups. */
  groups: { title: string; items: string[] }[];
};

export const packages: SeoPackage[] = [
  {
    id: "starter",
    stage: "Essential growth",
    name: "Starter",
    tagline: "Get your website found.",
    price: 12000,
    forWho: "Ideal for small businesses and local service providers looking to establish a strong online presence.",
    homePoints: [
      "15 targeted keywords",
      "2 SEO-optimised blog posts a month",
      "SEO audit and Google Business Profile optimisation",
      "Essential AEO and GEO",
    ],
    limits: [
      { label: "Keywords", value: "15" },
      { label: "Page optimisation", value: "Important pages" },
      { label: "Blog posts a month", value: "2" },
      { label: "AEO and GEO", value: "Essential" },
    ],
    groups: [
      {
        title: "Keyword research & strategy",
        items: ["15 targeted keywords", "Keyword research and mapping", "Basic competitor analysis", "Search intent analysis"],
      },
      {
        title: "On-page SEO",
        items: [
          "Optimisation of important website pages based on targeted keywords",
          "Meta title and description optimisation",
          "Heading tag optimisation",
          "Image ALT text optimisation",
          "Internal linking improvements",
          "URL structure recommendations",
        ],
      },
      {
        title: "Technical SEO",
        items: [
          "Initial website SEO audit",
          "XML sitemap optimisation",
          "Robots.txt review",
          "Canonical tag checks",
          "Broken link identification",
          "Basic indexing and crawlability checks",
        ],
      },
      {
        title: "Local SEO",
        items: [
          "Google Business Profile optimisation",
          "Local keyword targeting",
          "Business information optimisation",
          "Local search visibility improvements",
        ],
      },
      {
        title: "Content marketing",
        items: ["2 SEO-optimised blog posts per month", "Existing content optimisation recommendations", "Basic content gap identification"],
      },
      {
        title: "AEO (Answer Engine Optimisation)",
        items: [
          "FAQ content optimisation",
          "Question-based keyword targeting",
          "Featured snippet optimisation",
          "Content structuring for direct answers",
        ],
      },
      {
        title: "GEO (Generative Engine Optimisation)",
        items: [
          "Basic brand entity optimisation",
          "AI-friendly content structuring",
          "Semantic content optimisation",
          "Basic AI search discoverability recommendations",
        ],
      },
      { title: "Link building", items: ["Basic backlink building", "Competitor backlink overview"] },
      {
        title: "Reporting & analytics",
        items: ["Google Analytics 4 monitoring", "Google Search Console monitoring", "Monthly SEO performance report"],
      },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Get your business discovered and chosen.",
    price: 20000,
    featured: true,
    forWho: "Designed for growing businesses looking to increase organic traffic, improve keyword rankings and generate more qualified leads.",
    homePoints: [
      "30 targeted keywords",
      "4 SEO-optimised blog posts a month",
      "Up to 25 pages optimised a month",
      "Advanced AEO and GEO, with an AI visibility assessment",
    ],
    limits: [
      { label: "Keywords", value: "30" },
      { label: "Page optimisation", value: "Up to 25 a month" },
      { label: "Blog posts a month", value: "4" },
      { label: "AEO and GEO", value: "Advanced" },
    ],
    groups: [
      {
        title: "Keyword research & strategy",
        items: [
          "30 targeted keywords",
          "Advanced keyword research and mapping",
          "Competitor SEO analysis",
          "Keyword gap analysis",
          "Search intent analysis",
          "Keyword cannibalisation analysis",
        ],
      },
      {
        title: "On-page SEO",
        items: [
          "Optimisation of up to 25 important website pages per month",
          "Advanced meta tag optimisation",
          "Heading structure optimisation",
          "Internal linking strategy",
          "Image SEO optimisation",
          "Existing content optimisation",
        ],
      },
      {
        title: "Technical SEO",
        items: [
          "Comprehensive technical SEO audit",
          "Technical SEO issue identification and fixes",
          "Schema markup implementation",
          "Canonical and indexing optimisation",
          "Core Web Vitals monitoring",
          "Crawlability and indexability improvements",
          "Duplicate content analysis",
        ],
      },
      {
        title: "Local SEO",
        items: [
          "Google Business Profile optimisation and management",
          "Local keyword optimisation",
          "Local SEO strategy",
          "Local citation opportunities",
        ],
      },
      {
        title: "Content marketing",
        items: [
          "4 SEO-optimised blog posts per month",
          "Content gap analysis",
          "Content refresh strategy",
          "Competitor content analysis",
          "Topical content planning",
        ],
      },
      {
        title: "AEO (Answer Engine Optimisation)",
        items: [
          "Advanced FAQ optimisation",
          "Featured snippet and People Also Ask targeting",
          "Conversational search optimisation",
          "Question-based content strategy",
          "Structured data for relevant content types",
        ],
      },
      {
        title: "GEO (Generative Engine Optimisation)",
        items: [
          "Advanced entity optimisation",
          "AI search visibility assessment",
          "Content optimisation for ChatGPT, Gemini and Perplexity discovery",
          "Brand mention opportunity analysis",
          "Topical authority development",
          "AI-friendly content architecture",
        ],
      },
      {
        title: "Link building & authority",
        items: [
          "Quality backlink acquisition",
          "Competitor backlink analysis",
          "Strategic link-building outreach",
          "Relevant website and directory opportunities",
        ],
      },
      {
        title: "Reporting & analytics",
        items: [
          "GA4 and Google Search Console analysis",
          "Conversion tracking recommendations",
          "Monthly keyword ranking report",
          "Organic traffic and performance analysis",
          "Monthly SEO strategy review",
        ],
      },
    ],
  },
  {
    id: "premium",
    stage: "Advanced growth",
    name: "Premium",
    tagline: "Build search visibility and brand authority across Google and AI platforms.",
    price: 35000,
    forWho: "A comprehensive search growth solution for e-commerce businesses, large websites and brands targeting competitive markets.",
    homePoints: [
      "70 to 150 targeted keywords",
      "6 SEO-optimised blog posts a month",
      "Ecommerce, product and category page SEO",
      "Comprehensive AEO and GEO, plus digital PR",
    ],
    limits: [
      { label: "Keywords", value: "70 to 150" },
      { label: "Page optimisation", value: "Unlimited*" },
      { label: "Blog posts a month", value: "6" },
      { label: "AEO and GEO", value: "Comprehensive" },
    ],
    groups: [
      {
        title: "Keyword research & strategy",
        items: [
          "70 to 150 targeted keywords",
          "Comprehensive keyword research and mapping",
          "Advanced competitor analysis",
          "Keyword gap and opportunity analysis",
          "Search intent and topical authority strategy",
          "Keyword cannibalisation analysis",
          "Product and category keyword targeting",
        ],
      },
      {
        title: "On-page SEO",
        items: [
          "Unlimited existing website page optimisation*",
          "Product page optimisation",
          "Category page optimisation",
          "Landing page optimisation",
          "Advanced meta tag optimisation",
          "Internal linking strategy",
          "Content optimisation and refresh",
          "Product image SEO optimisation",
        ],
      },
      {
        title: "Technical SEO",
        items: [
          "Comprehensive technical SEO audit",
          "Advanced technical SEO optimisation",
          "E-commerce SEO architecture",
          "Product, review and organisation schema",
          "Indexing and crawl budget optimisation",
          "Core Web Vitals optimisation recommendations",
          "Duplicate content and canonical management",
          "Pagination and faceted navigation recommendations",
          "Website migration SEO support, where applicable",
        ],
      },
      {
        title: "Local SEO",
        items: ["Google Business Profile optimisation, if applicable", "Local search strategy", "Local visibility improvements"],
      },
      {
        title: "Content marketing",
        items: [
          "6 SEO-optimised blog posts per month",
          "Comprehensive content strategy",
          "Topical authority development",
          "Content gap analysis",
          "Existing content optimisation",
          "Editorial calendar planning",
        ],
      },
      {
        title: "AEO (Answer Engine Optimisation)",
        items: [
          "Advanced answer-focused content strategy",
          "Featured snippet optimisation",
          "People Also Ask targeting",
          "Advanced conversational search optimisation",
          "Question-based content development",
          "Structured data strategy",
          "Answer engine visibility analysis",
        ],
      },
      {
        title: "GEO (Generative Engine Optimisation)",
        items: [
          "Advanced entity and brand optimisation",
          "AI search visibility analysis",
          "AI citation opportunity analysis",
          "AI search competitor analysis",
          "Brand mention monitoring across supported platforms",
          "Content optimisation for ChatGPT, Gemini and Perplexity discovery",
          "Advanced topical authority development",
          "Digital brand authority strategy",
          "AI-friendly content architecture",
        ],
      },
      {
        title: "Link building & digital PR",
        items: [
          "Strategic backlink acquisition",
          "Competitor backlink analysis",
          "Advanced link-building outreach",
          "Digital PR opportunities",
          "Brand mention monitoring",
          "Authority-building strategy",
        ],
      },
      {
        title: "Reporting & analytics",
        items: [
          "Advanced GA4 and Google Search Console analysis",
          "E-commerce conversion tracking recommendations",
          "Organic traffic and revenue analysis, where tracking is available",
          "Keyword performance monitoring",
          "Monthly competitor analysis",
          "Detailed monthly SEO and AI visibility report",
          "Monthly strategy and performance review",
        ],
      },
    ],
  },
];

/** Comparison table. Each row: [feature, Starter, Growth, Premium].
 *  Use "yes" for a tick and "" for not included; any other text is shown as written. */
export const packageCompare: [string, string, string, string][] = [
  ["Targeted keywords", "15", "30", "70 to 150"],
  ["Page optimisation", "Important pages", "Up to 25 a month", "Unlimited*"],
  ["Technical SEO", "Basic", "Advanced", "Comprehensive"],
  ["Competitor analysis", "Basic", "Advanced", "Comprehensive"],
  ["Google Business Profile", "yes", "yes", "If applicable"],
  ["Blog posts a month", "2", "4", "6"],
  ["Schema markup", "Basic checks", "yes", "Advanced"],
  ["Backlink building", "Basic", "Strategic", "Advanced"],
  ["Content strategy", "Basic", "Advanced", "Comprehensive"],
  ["AEO", "Essential", "Advanced", "Comprehensive"],
  ["GEO", "Essential", "Advanced", "Comprehensive"],
  ["AI visibility analysis", "", "yes", "Advanced"],
  ["Conversion tracking", "Recommendations", "Recommendations", "Advanced analysis"],
  ["Monthly reporting", "yes", "yes", "Detailed"],
];

export const unlimitedNote =
  "Unlimited page optimisation applies to existing eligible website pages, subject to agreed priorities and available implementation capacity. It does not include unlimited new content creation or development.";

/** Terms and conditions, shown as an expandable FAQ. */
export const packageFaqs: QA[] = [
  { q: "How does billing work, and is there a minimum period?", a: "All packages are billed monthly. A minimum initial engagement of three months is recommended." },
  { q: "When are the target keywords decided?", a: "Keyword targets are finalised during the onboarding process." },
  { q: "What does the blog writing include?", a: "Blog writing includes SEO optimisation and basic publishing support." },
  { q: "What is not included in the packages?", a: "Major website development and extensive technical implementation are quoted separately. Paid backlink placements, premium PR campaigns and third-party subscriptions are excluded unless agreed separately." },
  { q: "Do you guarantee rankings, traffic or AI citations?", a: "No. Ranking positions, organic traffic growth and AI citations cannot be guaranteed." },
  { q: "What do the AEO and GEO activities focus on?", a: "They focus on improving content quality, discoverability, authority and eligibility for visibility in AI-powered search experiences." },
];
