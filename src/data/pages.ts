// Copy that appears only on the inner pages (About, Services, each service, Contact).
// Kept apart from site.ts so nothing here is repeated on the home page.

export type QA = { q: string; a: string };
export type Step = { title: string; text: string };

export type ServiceDetail = {
  audience: string;
  signs: string[];
  approach: Step[];
  deliverables: string[];
  tools: string[];
  faqs: QA[];
  /** Case study ids from site.ts that used this kind of work: shown as a short link only. */
  proof?: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "technical-seo": {
    audience: "For sites that Google struggles to crawl, sites that load slowly, and sites about to change platform, design or URLs.",
    signs: [
      "Pages you published weeks ago still aren't indexed.",
      "Search Console shows crawl errors, redirect chains or 'Crawled, currently not indexed'.",
      "Core Web Vitals fail on mobile, usually LCP or INP.",
      "A redesign, new CMS or domain move is coming up.",
    ],
    approach: [
      { title: "Crawl and compare", text: "Crawl the site with Screaming Frog and compare what it finds with what Search Console says Google has indexed." },
      { title: "Rank the issues", text: "Sort every issue by how many pages it touches and how much traffic those pages bring, so the fixes that matter go first." },
      { title: "Brief the developers", text: "Write tickets developers can act on: the URL pattern, the problem, the fix and how to check it." },
      { title: "Verify after release", text: "Re-crawl after each release and watch the indexing and Core Web Vitals reports until the numbers settle." },
    ],
    deliverables: ["Prioritised technical audit", "Developer-ready fix list", "Redirect map for migrations", "Post-release check report"],
    tools: ["Screaming Frog", "Google Search Console", "Semrush", "Ahrefs"],
    faqs: [
      { q: "What does a technical SEO audit check?", a: "Crawlability, indexing, redirects, canonical tags, page speed and Core Web Vitals, mobile rendering, JavaScript rendering, structured data and internal linking. Each issue comes with the pages affected and a suggested fix." },
      { q: "Can I keep my rankings during a website migration?", a: "Most of them, if the move is planned. That means a full URL inventory, one-to-one redirects, keeping content and internal links intact, and watching Search Console closely for several weeks after launch." },
      { q: "Do JavaScript websites rank on Google?", a: "They can. Google renders JavaScript, but it takes extra work and things go wrong. Server-side rendering or static pages put the important content and links in the HTML from the start." },
    ],
  },
  "on-page-seo": {
    audience: "For sites with useful pages stuck on page two, or pages that rank for the wrong searches.",
    signs: [
      "Pages climb to page two and stall there.",
      "Several of your pages compete for the same keyword.",
      "Titles and descriptions are duplicated or cut off in results.",
      "Your most important pages get few internal links.",
    ],
    approach: [
      { title: "Match the intent", text: "Check what ranks for each target query today and what the searcher wants: a guide, a comparison, a service page or a product." },
      { title: "One topic per page", text: "Give every page a clear primary topic and keyword set, so your pages stop competing with each other." },
      { title: "Rewrite the page", text: "Titles, descriptions, headings, opening paragraphs, images and alt text, written for the reader and clear to search engines." },
      { title: "Link and measure", text: "Add internal links from related pages, then track clicks and positions for each page in Search Console." },
    ],
    deliverables: ["Keyword-to-page map", "Rewritten titles and meta descriptions", "Page-by-page content recommendations", "Internal linking plan"],
    tools: ["Google Search Console", "Semrush", "Ahrefs", "Screaming Frog"],
    proof: ["case-uae-real-estate", "case-india-lending"],
    faqs: [
      { q: "How long should a title tag be?", a: "Google doesn't set a limit, but titles longer than about 60 characters are often cut off in results. Put the main topic near the start and keep every title unique." },
      { q: "Does Google still use meta descriptions?", a: "Google rewrites many of them, but a clear description that matches the page is still shown for plenty of searches and can lift clicks. It doesn't affect rankings directly." },
      { q: "How often should on-page SEO be reviewed?", a: "Review key pages every few months, and whenever Search Console shows rankings or click-through rates falling. What searchers want changes, and pages need to keep up." },
    ],
  },
  "off-page-seo": {
    audience: "For businesses whose competitors have more links, more mentions and more trust in Google's eyes.",
    signs: [
      "Competitors with thinner content still outrank you.",
      "Few other websites mention or link to your brand.",
      "Your backlink profile has spammy or unrelated links.",
      "AI answers name competitors and leave you out.",
    ],
    approach: [
      { title: "Benchmark the gap", text: "Compare your referring domains with competitors in Ahrefs and Semrush to see where they earn links that you don't." },
      { title: "Find a reason to link", text: "Look for data, guides, stories and expertise that journalists, partners and directories would want to cite." },
      { title: "Reach out properly", text: "Pitch relevant publications and websites one at a time. No link farms and no paid link networks." },
      { title: "Track what lands", text: "Monitor new links and brand mentions, and keep an eye on the profile for toxic links." },
    ],
    deliverables: ["Competitor backlink gap report", "Outreach target list", "Digital PR story ideas", "Monthly link and mention report"],
    tools: ["Ahrefs", "Semrush", "Google Search Console"],
    faqs: [
      { q: "Are backlinks still important for SEO?", a: "Yes. Links from relevant, trusted websites are still one of the ways Google judges authority. A handful of good links does more than hundreds of weak ones." },
      { q: "What is digital PR?", a: "Earning coverage and links from news sites, blogs and industry publications by giving them something worth writing about, such as data, expert comment or a useful resource." },
      { q: "Should I buy backlinks?", a: "No. Buying links that pass ranking value breaks Google's spam policies. The links can be ignored, and the site can get a manual action." },
    ],
  },
  "keyword-content-strategy": {
    audience: "For businesses that publish content but can't say which pieces bring in customers.",
    signs: [
      "Blog posts go out without a keyword plan behind them.",
      "Traffic arrives but rarely turns into enquiries.",
      "Competitors cover topics you haven't touched.",
      "Nobody is sure what to publish next.",
    ],
    approach: [
      { title: "Research demand", text: "Pull keywords from Semrush, Ahrefs and Search Console, then check the live results to understand intent." },
      { title: "Cluster by topic", text: "Group keywords that Google answers with the same pages, so one strong page covers a whole cluster." },
      { title: "Find the gaps", text: "Compare your coverage with competitors to find the topics and questions you're missing." },
      { title: "Plan the calendar", text: "Turn clusters into briefs and a publishing order, starting with the pages closest to revenue." },
    ],
    deliverables: ["Keyword research sheet with intent", "Topic cluster map", "Content gap report", "Content briefs and calendar"],
    tools: ["Semrush", "Ahrefs", "Google Search Console", "ChatGPT", "Claude"],
    proof: ["case-india-forex", "case-uae-real-estate"],
    faqs: [
      { q: "What is keyword clustering?", a: "Grouping keywords that Google answers with the same pages. Each group becomes one page, which avoids thin articles that overlap and compete." },
      { q: "What is topical authority?", a: "The trust a site earns by covering a subject in depth, with connected pages that answer the main questions people ask about it." },
      { q: "How many blog posts should I publish each month?", a: "There's no magic number. A few well-planned pieces that each target a clear cluster usually do more than a stream of quick posts." },
    ],
  },
  "ai-search-optimisation": {
    audience: "For brands that want to be named in Google AI Overviews, ChatGPT, Perplexity and Gemini answers as well as in search results.",
    signs: [
      "AI answers about your category name competitors and skip you.",
      "Your robots.txt or firewall may be blocking AI crawlers.",
      "The answer on your pages sits under long introductions.",
      "Your business details differ across your site, profiles and directories.",
    ],
    approach: [
      { title: "Check visibility today", text: "Ask ChatGPT, Perplexity, Gemini and Google the questions your customers ask, and record who gets named and cited." },
      { title: "Let AI crawlers in", text: "Make sure AI crawlers can reach the site, and add an llms.txt file and structured data that describe the business clearly." },
      { title: "Write answer-first", text: "Rework key pages with question-led headings and short, quotable answers near the top." },
      { title: "Strengthen the entity", text: "Make your name, services and details match across the web, and earn mentions on the sources AI tools draw from." },
    ],
    deliverables: ["AI visibility baseline across platforms", "Crawler access and llms.txt setup", "Answer-first page rewrites", "Entity consistency checklist"],
    tools: ["ChatGPT", "Claude", "MCP workflows", "Google Search Console"],
    faqs: [
      { q: "What is an llms.txt file?", a: "A plain-text file at the root of a website that summarises the site and links to its key pages for AI tools. It's a proposed standard, so some tools use it and others ignore it." },
      { q: "How do you measure AI search visibility?", a: "By running a fixed set of customer questions through the main AI platforms on a schedule and tracking how often the brand is named or cited, alongside referral traffic from AI tools in GA4." },
      { q: "Does AI search replace SEO?", a: "No. AI Overviews and most AI answer tools still draw on pages that search engines can crawl and trust, so solid SEO is where AI visibility starts." },
    ],
  },
  "local-seo": {
    audience: "For businesses that serve customers in a city or region: clinics, hotels, showrooms, branches and service providers.",
    signs: [
      "You don't appear in the map results for 'near me' searches.",
      "Your Google Business Profile is incomplete or unverified.",
      "Your address or phone number differs across directories.",
      "Competitors have more reviews, and more recent ones.",
    ],
    approach: [
      { title: "Audit the profile", text: "Review your Google Business Profile: categories, services, photos, hours, products and posts." },
      { title: "Fix your NAP", text: "Make your name, address and phone number match on your site and on the directories that matter in your market." },
      { title: "Build local pages", text: "Create location pages with real local detail, never copies with the city name swapped." },
      { title: "Grow reviews", text: "Set up a simple routine for asking customers for reviews and replying to every one." },
    ],
    deliverables: ["Google Business Profile audit and fixes", "Citation clean-up list", "Location page plan", "Review request routine"],
    tools: ["Google Business Profile", "Google Search Console", "Semrush", "GA4"],
    proof: ["case-india-forex"],
    faqs: [
      { q: "What decides ranking in the Google map pack?", a: "Google names three main factors: how relevant the business is to the search, how far it is from the searcher, and how prominent it is, which includes reviews, links and how well known it is." },
      { q: "Do I need a separate page for each location?", a: "If you have several branches or serve several cities, yes. Each page needs its own address details, services and local information." },
      { q: "Do reviews help local SEO?", a: "Yes. The number, quality and recency of reviews feed into prominence, and replying shows customers and Google that the business is active." },
    ],
  },
  "ecommerce-seo": {
    audience: "For Shopify, WooCommerce and custom online stores that want more product traffic from organic search.",
    signs: [
      "Category pages have no text and rank for nothing.",
      "Filters create thousands of near-duplicate URLs.",
      "Product descriptions are copied from the manufacturer.",
      "Discontinued products leave 404 pages behind.",
    ],
    approach: [
      { title: "Map the catalogue", text: "Match categories and products to the words shoppers actually search with." },
      { title: "Control crawling", text: "Decide which filter combinations deserve their own indexable pages and keep the rest out of the index." },
      { title: "Improve the pages", text: "Write unique product descriptions, add product schema and give category pages copy that helps people choose." },
      { title: "Measure revenue", text: "Track organic revenue by category and product in GA4, and move effort to where it pays." },
    ],
    deliverables: ["Category and product keyword map", "Faceted navigation rules", "Product schema setup", "Organic revenue reporting"],
    tools: ["Shopify", "WooCommerce", "Screaming Frog", "GA4"],
    faqs: [
      { q: "Should filter pages be indexed?", a: "Only the combinations people search for, such as 'black running shoes'. Index those as proper landing pages and keep the rest out with canonical tags, noindex or crawl rules." },
      { q: "What should I do with out-of-stock products?", a: "If the product is coming back, keep the page live and show the stock status. If it's gone for good, redirect it to the closest alternative or to its category." },
      { q: "Does product schema help SEO?", a: "It makes products eligible for rich results that show price, availability and reviews, which can lift clicks. It doesn't raise rankings on its own." },
    ],
  },
  "seo-analytics": {
    audience: "For teams with data in GA4 and Search Console but no clear answer on what SEO is worth to the business.",
    signs: [
      "You can't tell which pages bring leads or sales.",
      "GA4 is installed but conversions aren't tracked.",
      "Reports show traffic and stop there.",
      "Organic traffic dropped and nobody knows why.",
    ],
    approach: [
      { title: "Audit the tracking", text: "Check GA4, Google Tag Manager and Search Console for missing events, duplicate tags and broken conversions." },
      { title: "Agree what counts", text: "Settle on the conversions and KPIs that matter to the business before building any report." },
      { title: "Build the reporting", text: "Connect queries, pages, traffic and conversions in one view the whole team can read." },
      { title: "Act on the numbers", text: "Review the data each month and pick the next moves, from pages losing clicks to queries sitting just off page one." },
    ],
    deliverables: ["Tracking audit", "Conversion and event setup", "SEO performance dashboard", "Monthly insight report"],
    tools: ["GA4", "Google Tag Manager", "Google Search Console", "Microsoft Clarity"],
    faqs: [
      { q: "Why do GA4 and Search Console show different numbers?", a: "They measure different things. Search Console counts clicks from Google Search, while GA4 counts sessions on your site and depends on tracking and cookie consent. Some gap is normal." },
      { q: "Which KPIs should SEO be judged on?", a: "Organic conversions and revenue first, then clicks, impressions and rankings for the queries that matter to the business." },
      { q: "How do I find out why organic traffic dropped?", a: "Line up the drop in Search Console against Google updates, site releases and tracking changes, then narrow it down by page, query, country and device." },
    ],
  },
  "google-ads-ppc": {
    audience: "For businesses that need leads now, or want paid and organic search working from the same data.",
    signs: [
      "Campaigns spend money but conversions aren't tracked.",
      "Broad keywords burn budget on irrelevant searches.",
      "Ads compete with pages that already rank organically.",
      "Nobody knows the real cost per lead.",
    ],
    approach: [
      { title: "Tracking first", text: "Set up conversion tracking through Google Tag Manager and GA4 before paying for a single click." },
      { title: "Focused campaigns", text: "Group keywords by intent, write ads that match them and send each click to the most relevant landing page." },
      { title: "Cut the waste", text: "Review search terms, add negative keywords and shift bids and budget toward what converts." },
      { title: "Share data with SEO", text: "Feed the search terms that convert into the organic keyword and content plan." },
    ],
    deliverables: ["Account and campaign structure", "Conversion tracking setup", "Search term and negative keyword reviews", "ROAS and cost-per-lead reporting"],
    tools: ["Google Ads", "Google Tag Manager", "GA4"],
    faqs: [
      { q: "Should I run Google Ads and SEO at the same time?", a: "Often, yes. Ads bring in leads while SEO builds, and the search term data from ads shows which keywords actually convert." },
      { q: "How much should I spend on Google Ads?", a: "It depends on what clicks cost in your market and how many leads you need. Start with a test budget, measure cost per lead, then scale what works." },
      { q: "What is ROAS?", a: "Return on ad spend: revenue from ads divided by what the ads cost. A ROAS of 4 means every rupee spent brought back four." },
    ],
  },
};

/** "Which service do I need?" on /services/. */
export const serviceFinder = [
  { problem: "Traffic fell after a redesign or migration", answer: "Start by finding what broke: redirects, indexing or rendering. Then confirm the cause in your data.", slugs: ["technical-seo", "seo-analytics"] },
  { problem: "Competitors show up in AI answers and we don't", answer: "AI tools need to reach, understand and trust your brand. That means crawler access, answer-first pages and mentions on other sites.", slugs: ["ai-search-optimisation", "off-page-seo"] },
  { problem: "We want more calls from nearby customers", answer: "Map results and 'near me' searches run on your Google Business Profile, consistent details and reviews.", slugs: ["local-seo"] },
  { problem: "Our products don't show up on Google", answer: "Usually a mix of thin category pages, duplicate filter URLs and crawl problems in the store.", slugs: ["ecommerce-seo", "technical-seo"] },
  { problem: "We publish content but it doesn't rank", answer: "Content without a keyword and topic plan rarely ranks. Fix the plan first, then the pages.", slugs: ["keyword-content-strategy", "on-page-seo"] },
  { problem: "We need leads this month", answer: "SEO takes months. Search ads can bring enquiries in days while organic work builds.", slugs: ["google-ads-ppc"] },
  { problem: "We can't tell what SEO is worth", answer: "Fix tracking, agree the KPIs and build reports that tie search to leads and revenue.", slugs: ["seo-analytics"] },
  { problem: "Competitors have far more authority", answer: "Close the link gap with outreach and digital PR that earns mentions on relevant sites.", slugs: ["off-page-seo"] },
];

/** Ways to work together, on /services/. */
export const engagements = [
  { k: "Start", title: "SEO audit", text: "A review of your site's technical health, content and competitors, ending in a short list of priorities. Ask for one free on WhatsApp." },
  { k: "Focused", title: "Projects", text: "One piece of work with a clear finish line, such as a site migration, an AI search setup or a tracking fix." },
  { k: "Ongoing", title: "Monthly SEO", text: "Steady work across technical, content and authority, with a monthly report on rankings, traffic, conversions and AI visibility." },
];

export const servicesFaqs: QA[] = [
  { q: "Where should I start if I'm not sure which service I need?", a: "With an audit. It shows where the biggest gaps are, whether technical, content or authority, and which services will make a difference first." },
  { q: "Do I need all nine services?", a: "Rarely. Most businesses need two or three at a time, and the audit decides the order." },
  { q: "What do you need from me to get started?", a: "Your website, your goals and the markets you sell in. For deeper work, access to Google Search Console and GA4." },
  { q: "Can SEO and Google Ads be handled together?", a: "Yes. Running both from the same keyword and conversion data stops you paying for clicks you'd get organically, and shows which keywords bring customers." },
];

export const contactFaqs: QA[] = [
  { q: "What should I include in my message?", a: "Your website, what you want to improve (rankings, leads, AI visibility or something else) and the cities or countries you want to reach." },
  { q: "How quickly will I hear back?", a: "Usually the same day, by email or WhatsApp." },
  { q: "Can I get a free SEO audit?", a: "Yes. Send your website on WhatsApp and ask for a free SEO audit." },
  { q: "Do you work with clients outside Kerala?", a: "Yes. Projects for clients across India, the UAE and Qatar are delivered remotely." },
];

/** About page: career told as chapters (the home page no longer carries the timeline). */
export const aboutChapters = [
  { year: "2017", place: "Calicut", title: "Starting in social media", text: "My first job in digital marketing was Social Media Manager at Team Sign In, running content, community growth and paid social for agency clients.", role: "Social Media Manager · Team Sign In", dates: "Oct 2017 to Jun 2018" },
  { year: "2018", place: "Kochi", title: "Strategy and paid social", text: "At MPD Services I planned social strategy and content calendars and ran Facebook and Instagram advertising, with performance reporting for each campaign.", role: "Social Media Manager · MPD Services", dates: "Jul 2018 to Dec 2018" },
  { year: "2019", place: "Kochi", title: "The move into SEO", text: "I joined Spiderworks Technologies as an SEO Analyst and spent three years on audits, on-page work, content strategy, outreach and Google Business Profiles for a portfolio of clients.", role: "SEO Analyst · Spiderworks Technologies", dates: "Feb 2019 to Jun 2022" },
  { year: "2022", place: "Kochi", title: "WebCastle Media", text: "I joined WebCastle Media as an SEO Analyst, covering on-page, off-page and technical SEO plus App Store Optimization, local SEO, link building and client KPI reporting.", role: "SEO Analyst · WebCastle Media", dates: "Jun 2022 to Mar 2023" },
  { year: "2023", place: "Kochi", title: "Leading the SEO team", text: "In March 2023 I became SEO Team Lead. I run the agency's SEO for clients in India and the GCC.", role: "SEO Team Lead · WebCastle Media", dates: "Mar 2023 to now", current: true },
];

/** What the team-lead role covers today. */
export const aboutRole = [
  { title: "Strategy for enterprise accounts", text: "I own SEO strategy and delivery for the agency's larger clients, from the first audit to monthly reporting." },
  { title: "AEO and GEO frameworks", text: "I build the frameworks the team uses to get clients into Google AI Overviews, ChatGPT and other AI answers." },
  { title: "Paid and organic together", text: "I run Google Ads alongside SEO, so both channels work from the same keyword and conversion data." },
  { title: "Mentoring analysts", text: "I train and review the work of the SEO analysts on the team." },
];

/** How a project with me runs, drawn from what the site already promises. */
export const aboutWorking = [
  { k: "Remote", text: "Projects for India, the UAE and Qatar, delivered remotely from Kerala." },
  { k: "Same day", text: "Replies by email or WhatsApp, usually on the day you write." },
  { k: "Audit first", text: "Every project starts with a technical audit before any new content." },
  { k: "Monthly", text: "Reports on rankings, traffic, conversions and AI visibility." },
];
