// Single source of truth for all site copy.
// Every fact here comes from the previous nicemonjose.com — edit here, not in components.

export const site = {
  url: "https://nicemonjose.com",
  name: "Nicemon Jose",
  title: "Nicemon Jose: SEO Expert in Kottayam, Kerala | AEO & GEO",
  description:
    "Nicemon Jose is an SEO expert in Kottayam, Kerala, also working in AEO and GEO. 7+ years, 60+ projects. Rank on Google and get cited in AI answers.",
  ogTitle: "Nicemon Jose: SEO Expert in Kottayam, Kerala",
  ogDescription:
    "7+ years in SEO and 60+ projects across India, the UAE and Qatar. Technical SEO, AI search optimisation (AEO and GEO), local SEO and Google Ads.",
  gtmId: "GTM-5RKH2R3D",
  formspree: "https://formspree.io/f/mbdnwdoo",
  updated: "2026-12-26",
};

export const contact = {
  email: "contact@nicemonjose.com",
  phoneDisplay: "+91 85906 51594",
  phoneSchema: "+91-85906-51594",
  whatsapp: "https://wa.me/918590651594",
  whatsappAudit:
    "https://wa.me/918590651594?text=Hi%20Nicemon%2C%20I%27d%20like%20to%20get%20a%20free%20SEO%20audit%20for%20my%20website.",
  linkedin: "https://www.linkedin.com/in/itsnicemonjose/",
  linktree: "https://linktr.ee/itsnicemonjose",
  location: "Kottayam, Kerala, India",
  sameAs: [
    "https://www.linkedin.com/in/itsnicemonjose/",
    "https://linktr.ee/itsnicemonjose",
    "https://www.instagram.com/itsnicemonjose",
    "https://www.facebook.com/itsnicemonjose",
    "https://x.com/itsnicemonjose",
  ],
};

// Primary navigation. `section` = the home-page section that lights the item up while scrolling.
export const nav = [
  { href: "/", label: "Home", section: "top" },
  { href: "/about/", label: "About", section: "about" },
  { href: "/services/", label: "Services", section: "expertise" },
  { href: "/#work", label: "Work", section: "work" },
  { href: "/packages/", label: "Packages", section: "packages" },
  { href: "/blog/", label: "Blog", section: "blog" },
  { href: "/contact/", label: "Contact", section: "contact" },
];

export const stats = [
  { value: 7, suffix: "+", label: "Years in SEO" },
  { value: 60, suffix: "+", label: "Projects delivered" },
  { value: 10, suffix: "+", label: "Industry verticals" },
  { value: 500, suffix: "+", label: "Audits completed" },
];

// Shown under the hero CTAs: core expertise as crawlable, linked text.
export const heroServices = [
  { label: "On Page SEO", slug: "on-page-seo" },
  { label: "Technical SEO", slug: "technical-seo" },
  { label: "Local SEO", slug: "local-seo" },
  { label: "Ecommerce SEO", slug: "ecommerce-seo" },
  { label: "AI Search (AEO & GEO)", slug: "ai-search-optimisation" },
  { label: "Google Ads", slug: "google-ads-ppc" },
];


export const about = {
  paragraphs: [
    "Nicemon Jose is an SEO expert in Kottayam, Kerala, and a digital marketing strategist with over 7 years in search engine optimisation. He is the SEO Team Lead at WebCastle Media Pvt Ltd, Kochi, where he leads SEO strategy for businesses across India and the GCC.",
    "Across 60+ projects in hospitality, finance, real estate, e-commerce and automotive, his work spans technical SEO, keyword research, content strategy, local SEO, Google Ads and organic growth.",
    "His specialism is AI search optimisation (AEO and GEO): helping businesses show up in Google AI Overviews, ChatGPT and other AI-powered search through entity optimisation, structured data, semantic SEO and authoritative content.",
  ],
  principles: [
    { k: "01", title: "Foundation first", text: "Fix crawling, indexing and Core Web Vitals before writing a single new page, so content has a fair chance to rank." },
    { k: "02", title: "Entities over keywords", text: "Map the topics and entities a business should own, then build clusters that make the whole site an authority." },
    { k: "03", title: "Answer-first content", text: "Question-led headings and short answer blocks that featured snippets and AI Overviews can lift and cite." },
  ],
};

export const services = [
  {
    slug: "technical-seo", title: "Technical SEO", tag: "SEO",
    text: "Build a technically sound website that search engines can efficiently crawl, render, understand and index.",
    points: ["Technical SEO audits", "Crawlability and indexability", "Core Web Vitals and page speed optimisation", "Website migration SEO", "JavaScript SEO and rendering", "Website architecture and internal linking"],
  },
  {
    slug: "on-page-seo", title: "On-Page SEO", tag: "SEO",
    text: "Optimise website pages for search intent, topical relevance and better organic search performance.",
    points: ["Meta title and description optimisation", "Heading structure optimisation", "Content optimisation", "Keyword placement and mapping", "Internal linking optimisation", "Image SEO"],
  },
  {
    slug: "off-page-seo", title: "Off-Page SEO & Digital PR", tag: "Authority",
    text: "Strengthen website authority and brand credibility through strategic link acquisition and digital reputation building.",
    points: ["Strategic link building", "Digital PR and media outreach", "Competitor backlink analysis", "Brand mentions and authority building", "Backlink profile analysis"],
  },
  {
    slug: "keyword-content-strategy", title: "Keyword Research & Content Strategy", tag: "Strategy",
    text: "Discover valuable search opportunities and develop content strategies that attract the right audience.",
    points: ["Advanced keyword research", "Search intent analysis", "Keyword clustering and mapping", "Topical authority development", "Content gap analysis", "SEO content planning"],
  },
  {
    slug: "ai-search-optimisation", title: "AI Search Optimisation", tag: "AEO & GEO",
    text: "Improve brand visibility across AI-powered search engines and generative answer platforms.",
    points: ["Answer Engine Optimisation (AEO)", "Generative Engine Optimisation (GEO)", "Google AI Overviews optimisation", "ChatGPT and Perplexity visibility", "Entity and brand optimisation", "AI crawler accessibility", "AI citation and visibility analysis"],
  },
  {
    slug: "local-seo", title: "Local SEO", tag: "SEO",
    text: "Help businesses improve their visibility in local search results and attract customers in their target locations.",
    points: ["Google Business Profile optimisation", "Local keyword research", "Local landing page optimisation", "Citation and directory management", "Local link building", "Review and reputation management"],
  },
  {
    slug: "ecommerce-seo", title: "Ecommerce SEO", tag: "SEO",
    text: "Drive organic product discovery and improve search visibility across ecommerce websites.",
    points: ["Product and category page optimisation", "Ecommerce keyword research", "Faceted navigation optimisation", "Product content optimisation", "Ecommerce site architecture", "Organic shopping visibility"],
  },
  {
    slug: "seo-analytics", title: "SEO Analytics & Performance", tag: "Analytics",
    text: "Turn search performance data into actionable insights that drive measurable organic growth.",
    points: ["Google Analytics 4 (GA4)", "Google Search Console analysis", "Organic traffic and conversion analysis", "SEO performance reporting", "Competitor performance analysis", "SEO opportunity identification"],
  },
  {
    slug: "google-ads-ppc", title: "Google Ads & PPC", tag: "Paid Media",
    text: "Reach high-intent audiences through targeted paid search campaigns and performance-focused advertising.",
    points: ["Google Search Ads", "Campaign strategy and setup", "Keyword and audience targeting", "Conversion tracking", "Campaign optimisation", "Performance and ROAS analysis"],
  },
];

export type Service = (typeof services)[number];

// Extra blocks on each /services/<slug>/ page, using only content already on the site.
// faqs = questions from `faqs` below; cases = case study ids that used this kind of work.
const commonFaqs = [
  "How long does SEO take to show results?",
  "Does Nicemon Jose work with businesses outside Kerala?",
  "How can I contact Nicemon Jose?",
];
export const serviceExtras: Record<string, { faqs: string[]; cases?: string[]; engines?: boolean }> = {
  "technical-seo": { faqs: ["How do I choose an SEO expert in Kerala?", ...commonFaqs] },
  "on-page-seo": { faqs: commonFaqs, cases: ["case-uae-real-estate", "case-india-forex", "case-india-lending"] },
  "off-page-seo": { faqs: commonFaqs },
  "keyword-content-strategy": { faqs: commonFaqs, cases: ["case-uae-real-estate", "case-india-forex", "case-india-lending"] },
  "ai-search-optimisation": {
    engines: true,
    faqs: [
      "What is the difference between SEO, AEO and GEO?",
      "Is Nicemon Jose an AEO and GEO expert?",
      "Can you guarantee my website will be cited by ChatGPT or Google AI Overviews?",
      "How can I contact Nicemon Jose?",
    ],
  },
  "local-seo": { faqs: commonFaqs, cases: ["case-india-forex"] },
  "ecommerce-seo": { faqs: commonFaqs },
  "seo-analytics": { faqs: ["Which SEO tools does Nicemon Jose use?", ...commonFaqs] },
  "google-ads-ppc": { faqs: ["Does Nicemon Jose work with businesses outside Kerala?", "How can I contact Nicemon Jose?"] },
};

export const engines = [
  {
    id: "seo",
    name: "SEO",
    full: "Search engine optimisation",
    goal: "Rank in search results",
    where: "Google and Bing results, map pack",
    levers: "Technical health, keywords, content, links",
    measured: "Rankings, clicks, organic traffic",
  },
  {
    id: "aeo",
    name: "AEO",
    full: "Answer engine optimisation",
    goal: "Be the direct answer to a question",
    where: "Featured snippets, People Also Ask, Google AI Overviews, voice assistants",
    levers: "Question-led headings, short answer blocks, FAQ structure",
    measured: "Snippet and AI Overview appearances",
  },
  {
    id: "geo",
    name: "GEO",
    full: "Generative engine optimisation",
    goal: "Be named or cited in AI-generated answers",
    where: "ChatGPT, Gemini, Perplexity, Claude, Google AI Mode",
    levers: "Consistent entity details, citable facts and figures, mentions on trusted sites, AI crawler access",
    measured: "Brand mentions and citations in AI answers, AI referral traffic",
  },
] as const;

export type CaseStudy = {
  id: string;
  index: string;
  sector: string;
  market: string;
  title: string;
  metric: string;
  metricLabel: string;
  timeframe: string;
  role: string;
  summary: string;
  outcomes: string[];
  queries: string[];
  entities: string[];
  approach: { title: string; text: string }[];
  hub: string;
  tone: "green" | "amber" | "violet";
  /** Optional Search Console screenshot: public/images/work/NAME.webp plus a 720px wide NAME-720.webp. */
  proof?: { image: string; width: number; height: number; stats: string; period: string; alt: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "case-uae-real-estate",
    index: "01",
    sector: "Real estate rentals",
    market: "UAE · Dubai",
    title: "500+ keyword rankings for a UAE real estate rental site",
    metric: "547.96%",
    metricLabel: "increase in organic traffic",
    timeframe: "6 months",
    role: "Semantic SEO strategy & topical authority",
    summary:
      "The site had service and listing pages, but Google did not treat it as an authority on rental accommodation in Dubai. A Semantic SEO strategy built that authority across rental-related queries.",
    outcomes: ["500+ keywords ranked", "Organic traffic +547.96%", "Bounce rate down to 35.09%", "Session duration +80%", "No paid campaigns"],
    queries: ["bed space in Dubai", "apartments for rent in Dubai", "studio apartment for rent in Dubai"],
    entities: ["Bed Space", "Apartments for Rent", "Flats for Rent", "Studio Apartments", "Shared Accommodation", "Monthly Rentals", "Family Apartments", "Residential Communities"],
    approach: [
      { title: "Entity mapping", text: "Identified and connected the core rental entities, from bed space and studio apartments to monthly rentals and residential communities, as a semantic foundation." },
      { title: "Topic clusters", text: "Pillar pages for major rental categories, supported by pages on accommodation types, rental costs, popular communities, tenant guides, documentation and FAQs." },
      { title: "Semantic linking & schema", text: "Structured schema for listings and FAQs, with internal links between categories, locations and guides based on semantic relationships rather than navigation." },
      { title: "Content expansion", text: "Expanded content with related entities and intent variations in natural language instead of repeated keywords." },
    ],
    hub: "Dubai rentals",
    tone: "amber",
    proof: {
      image: "/images/work/gsc-uae-real-estate", width: 1219, height: 408,
      stats: "10.4K clicks and 468K impressions", period: "October 2022 to July 2023",
      alt: "Google Search Console graph for the UAE real estate rental site, October 2022 to July 2023: 10.4K clicks and 468K impressions, both rising",
    },
  },
  {
    id: "case-india-forex",
    index: "02",
    sector: "Forex services",
    market: "India · multiple cities",
    title: "500+ keyword rankings for a forex company across Indian cities",
    metric: "500+",
    metricLabel: "keywords ranked in six months",
    timeframe: "6 months",
    role: "Semantic SEO strategy & topical authority",
    summary:
      "Location pages and service content existed, but the site targeted a handful of primary keywords and wasn't seen as a complete resource for foreign exchange. Semantic SEO strengthened entity relationships and content depth.",
    outcomes: ["500+ keywords ranked", "City-level visibility across India", "Stronger topical authority", "No paid campaigns"],
    queries: ["currency exchange in Kochi", "forex card in Hyderabad", "buy foreign currency in Chennai"],
    entities: ["Currency Exchange", "Foreign Currency", "Forex Cards", "Travel Cards", "Money Transfer", "Exchange Rates", "Currency Conversion", "RBI Guidelines"],
    approach: [
      { title: "Entity mapping", text: "Connected currency exchange, forex and travel cards, international money transfer, conversion and exchange rates into one semantic model." },
      { title: "Topic clusters", text: "Pillar pages supported by city pages, currency guides, travel card information, exchange-rate content, documentation requirements and RBI guidelines." },
      { title: "Semantic linking & schema", text: "Financial-service and FAQ schema, with service, city, currency and educational pages linked by topical relevance." },
      { title: "Content expansion", text: "Expanded around related entities and location-based intent, including searches like “money exchange near airport”." },
    ],
    hub: "Forex",
    tone: "green",
    proof: {
      image: "/images/work/gsc-india-forex", width: 1398, height: 492,
      stats: "35K clicks and 5.41M impressions", period: "January to October 2026",
      alt: "Google Search Console graph for the Indian forex company, January to October 2026: 35K clicks and 5.41M impressions, both rising",
    },
  },
  {
    id: "case-india-lending",
    index: "03",
    sector: "Vehicle & personal loans",
    market: "India",
    title: "1,000+ keyword rankings for an Indian lender",
    metric: "1,000+",
    metricLabel: "keywords ranked in six months",
    timeframe: "6 months",
    role: "Semantic SEO strategy & topical authority",
    summary:
      "Product pages and informational content were treated by Google as isolated pages rather than a lending knowledge hub. A Semantic SEO strategy built topical authority across the lending ecosystem.",
    outcomes: ["1,000+ keywords ranked", "Visibility across loan products", "Driven purely by Semantic SEO"],
    queries: ["two wheeler loan", "used car loan interest rate", "vehicle loan EMI calculator"],
    entities: ["Two Wheeler Loan", "Used Car Loan", "Personal Loan", "Loan EMI", "Interest Rate", "Eligibility", "Credit Score", "Loan Calculator"],
    approach: [
      { title: "Entity mapping", text: "Connected loan products, EMI, interest rates, eligibility, credit score, repayment, documentation and calculators into a semantic framework." },
      { title: "Topic clusters", text: "Pillar pages for major loan products, supported by eligibility, interest-rate, EMI, documents, repayment, comparison and planning guides." },
      { title: "Semantic linking & schema", text: "Financial-service and FAQ schema, with stronger links between products, calculators and educational resources." },
      { title: "Content expansion", text: "Expanded around related entities and intent variations, from “bike loan eligibility” to “vehicle loan EMI calculator”." },
    ],
    hub: "Lending",
    tone: "violet",
  },
];

export const process = [
  { title: "Business & market research", text: "Understand the business, its competitors and its buyers in India or the GCC before changing anything." },
  { title: "Keyword & intent mapping", text: "Map high-value keywords to awareness, consideration and conversion stages using Semrush, Ahrefs and live SERP checks." },
  { title: "Technical foundation", text: "Fix crawling, indexing, Core Web Vitals and site architecture first, so new content has a fair chance to rank." },
  { title: "On-page & AEO structuring", text: "Rewrite pages with question-led headings, short answer blocks and FAQ sections that AI Overviews can lift." },
  { title: "Authority & entity signals", text: "Build topic clusters, internal links, quality backlinks and consistent entity details that Google and LLMs read as trust." },
  { title: "Reporting & iteration", text: "Report monthly on rankings, traffic, conversions and AI visibility, then adjust the plan." },
];

export const experience = [
  { from: "Mar 2023", to: "Present", role: "SEO Team Lead", org: "WebCastle Media Pvt Ltd", place: "Kochi", current: true, text: "Leads the agency's SEO team for clients in India and the GCC. Owns strategy and delivery for enterprise accounts, builds AEO and GEO frameworks, runs Google Ads alongside SEO and mentors SEO analysts." },
  { from: "Jun 2022", to: "Mar 2023", role: "SEO Analyst", org: "WebCastle Media Pvt Ltd", place: "Kochi", text: "On-page, off-page and technical SEO plus App Store Optimization. Keyword research, competitor benchmarking, local SEO, link building and client KPI reporting." },
  { from: "Feb 2019", to: "Jun 2022", role: "SEO Analyst", org: "Spiderworks Technologies", place: "Kochi", text: "Developed and executed SEO strategies for a portfolio of clients: audits, on-page optimisation, content strategy, outreach and Google Business Profile management." },
  { from: "Jul 2018", to: "Dec 2018", role: "Social Media Manager", org: "MPD Services", place: "Kochi", text: "Social strategy, content calendars and Facebook/Instagram advertising with performance reporting." },
  { from: "Oct 2017", to: "Jun 2018", role: "Social Media Manager", org: "Team Sign In", place: "Calicut", text: "Multi-platform social content, community growth and paid social campaigns for agency clients. His first role in digital marketing." },
];

export const clients = [
  "LuLu Forex", "Rent It Online", "Muthoot Capital", "Fragrant Nature Hotels", "Rizq Art Initiative",
  "Edroots International", "Insight Lightings", "Gulf Toys", "KEMS", "Zajil Telecom", "Kalaam Telecom",
  "Apachia", "Indus Motors", "Raindrops Resorts", "Zartek Technologies", "Doha Adventures",
  "Dr. Jojo Joseph", "Anooca", "Middle East Corrosion Conference",
];

export const industries = ["Hospitality", "Banking & finance", "Real estate", "E-commerce", "Automotive", "Telecom"];

export const toolGroups = [
  { group: "Analytics", tools: ["Google Search Console", "GA4", "Google Tag Manager", "Microsoft Clarity"] },
  { group: "Research & audits", tools: ["Semrush", "Ahrefs", "Screaming Frog"] },
  { group: "AI stack", tools: ["ChatGPT", "Claude", "MCP workflows"] },
  { group: "Platforms", tools: ["Shopify", "WooCommerce", "Google Ads", "Google Business Profile"] },
];

export const skills = [
  "Technical SEO", "SEO Strategy", "AI Search Optimisation", "Entity SEO", "Semantic SEO", "Local SEO",
  "Ecommerce SEO", "International SEO", "On-Page SEO", "Off-Page SEO", "Digital PR", "JavaScript SEO",
  "Topical Authority", "E-E-A-T", "Content Strategy", "Keyword Research", "Google Search Console",
  "GA4 & GTM", "Google Ads", "CRO",
];

export const credentials = [
  { kind: "Degree", title: "B.Sc. Electronics", note: "Academic foundation" },
  { kind: "Certification", title: "Digital Marketing", note: "Digital Skill Master" },
  { kind: "Languages", title: "English · Malayalam · Tamil", note: "Working languages" },
  { kind: "Markets", title: "India · UAE · Qatar · GCC", note: "Delivered remotely" },
];

// Short notes shown on the blog page only while there are no posts.
export const insights = [
  {
    tag: "AI search",
    title: "SEO, AEO and GEO are three layers of the same job",
    lede: "SEO gets a page ranked. AEO gets it chosen as the direct answer. GEO gets the brand named inside AI-generated responses.",
    body: "All three rest on the same base: a crawlable site, clear content and a business or person that search engines can identify. Skip the base and none of the layers hold.",
  },
  {
    tag: "Expectations",
    title: "How long SEO really takes",
    lede: "Most projects show clear results in 3 to 6 months.",
    body: "The timeline depends on how competitive the keywords are and where the site starts. The three case studies on this site each reached 500+ keyword rankings within six months.",
  },
  {
    tag: "Honesty",
    title: "No one can guarantee an AI citation",
    lede: "Each AI platform picks its own sources, so guarantees are a red flag.",
    body: "What can be done is removing the blockers and raising the odds: AI crawler access, answer-first content, structured data, consistent entity details across the web, and tracking how often the brand appears in AI answers.",
  },
  {
    tag: "Hiring",
    title: "How to choose an SEO expert",
    lede: "Ask for case studies with numbers and timeframes.",
    body: "Check that work starts with a technical audit before any new content, and ask how results are reported. Ask how they track visibility in Google AI Overviews and ChatGPT, since Google now shows AI answers above the results for many searches.",
  },
];

export const faqs = [
  { q: "Who is Nicemon Jose?", a: "Nicemon Jose is an SEO expert in Kottayam, Kerala, and the SEO Team Lead at WebCastle Media Pvt Ltd in Kochi. He specialises in SEO, AEO and GEO, has 7+ years of experience and has delivered 60+ projects for brands in India, the UAE and Qatar." },
  { q: "What is the difference between SEO, AEO and GEO?", a: "SEO helps a page rank in search results. AEO structures content so it's chosen as the direct answer in featured snippets and Google AI Overviews. GEO helps a brand get named and cited in answers from AI tools such as ChatGPT, Gemini and Perplexity." },
  { q: "Is Nicemon Jose an AEO and GEO expert?", a: "Yes. Nicemon Jose builds AEO and GEO frameworks at WebCastle Media for clients in India and the GCC. His work covers entity optimisation, structured data, FAQ schema, llms.txt and content written so AI Overviews and ChatGPT can quote it." },
  { q: "What SEO services does Nicemon Jose offer?", a: "Technical SEO, on-page SEO, off-page SEO and digital PR, keyword research and content strategy, AI search optimisation (AEO and GEO), local SEO, ecommerce SEO, SEO analytics and performance reporting, and Google Ads and PPC." },
  { q: "How do I choose an SEO expert in Kerala?", a: "Ask for case studies with numbers and timeframes, check that the work starts with a technical audit before any new content, and ask how results are reported. Also ask how they track visibility in Google AI Overviews and ChatGPT, since Google now shows AI answers above the results for many searches." },
  { q: "Is there an SEO expert in Kottayam who works with small local businesses?", a: "Yes. Nicemon Jose is based in Kottayam and works on local SEO, including Google Business Profile optimisation, local keyword research and local landing pages. The Starter package is designed for small businesses and local service providers." },
  { q: "Does Nicemon Jose work with businesses outside Kerala?", a: "Yes. Nicemon Jose works with clients across India, the UAE and Qatar, and delivers projects remotely." },
  { q: "How long does SEO take to show results?", a: "Most projects show clear results in 3 to 6 months. The timeline depends on how competitive the keywords are and where the site starts. The three case studies on this site each reached 500+ keyword rankings within six months." },
  { q: "Can you guarantee my website will be cited by ChatGPT or Google AI Overviews?", a: "No one can guarantee AI citations, because each platform picks its own sources. Nicemon Jose removes the blockers and raises the odds: AI crawler access, answer-first content, structured data, consistent entity details across the web, and tracking of how often the brand appears in AI answers." },
  { q: "Which industries has Nicemon Jose worked in?", a: "Hospitality, banking and financial services, real estate, e-commerce, automotive and telecom, with brands such as LuLu Forex, Muthoot Capital, Fragrant Nature Hotels and Zajil Telecom." },
  { q: "Which SEO tools does Nicemon Jose use?", a: "Google Search Console, GA4, Google Tag Manager, Microsoft Clarity, Semrush, Ahrefs and Screaming Frog, plus ChatGPT, Claude and MCP-based workflows." },
  { q: "How can I contact Nicemon Jose?", a: "Email contact@nicemonjose.com or message +91 85906 51594 on WhatsApp. You can also reach him on LinkedIn at linkedin.com/in/itsnicemonjose. He usually replies the same day." },
];

// Entity sphere in the hero: real topics from the site.
export const heroEntities = [
  "Technical SEO", "AEO", "GEO", "Entity SEO", "Schema", "E-E-A-T", "Local SEO", "Topical authority",
  "AI Overviews", "ChatGPT", "Perplexity", "Core Web Vitals", "llms.txt", "Hreflang", "GA4", "Search Console",
  "Semantic SEO", "Google Ads", "Shopify", "Answer blocks",
];
