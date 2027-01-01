---
title: How to Perform a Complete SEO Website Audit Using ChatGPT and Claude
seo_title: Free AI SEO Audit Skill for ChatGPT & Claude | 2027 Guide
description: Learn how to perform a complete SEO audit using ChatGPT and Claude. Download my free AI SEO audit skill and generate detailed HTML audit reports.
date: 2027-01-01
category: Technical SEO
service: technical-seo
cover: /images/blog/ai-seo-audit-guide
cover_alt: Cover for How to Perform a Complete SEO Website Audit Using ChatGPT and Claude: an audit report with prioritised findings and a 90-day plan
---
## Quick summary

Use my free SEO audit skill to turn website checks, Search Console data and crawl reports into a prioritised 90-day plan. This guide shows you how to set it up in ChatGPT or Claude, check the findings and generate a shareable HTML report. You can start with a URL alone. For reliable conclusions about indexing, traffic and rankings, you'll need supporting data.

## Why I created this skill

Over the past seven years, I've worked on SEO audits for businesses in healthcare, travel, finance, real estate, telecommunications, hospitality and e-commerce.

One of the hardest parts of an audit is deciding what to fix first. A website can load quickly and still struggle to rank. Another might have hundreds of indexed pages that attract very few visitors. Sometimes the biggest opportunity is hidden in a page that already gets plenty of impressions but rarely brings in an enquiry.

When I ask an AI assistant to audit a website, a suggestion like "improve internal linking" leaves me with more work. Which page needs the link? Where should I add it? What would someone reading that page find useful next?

I created the Advanced SEO Website Audit & Growth Strategist to make those questions part of every audit. It asks for evidence, affected URLs, specific fixes and a way to check whether each change worked.

I'm sharing the skill for free so that freelancers, agencies, marketers and business owners can use the same process. It also includes a template for a standalone HTML report that you can review in a browser and share with clients.

<div class="post-actions"><a class="btn btn-ember" href="/downloads/seo-website-audit.zip" download><span>Download the free AI SEO audit skill</span></a><a class="btn btn-line" href="/downloads/seo-audit-sample-report.html" target="_blank" rel="noopener"><span>Preview the HTML report</span></a></div>

## What is an AI SEO audit?

An AI SEO audit uses an AI assistant to examine website content and performance data, identify potential issues and suggest improvements. I use it to connect findings from different tools and decide which questions deserve a closer look.

Imagine a travel website with 50 landing pages for holidays departing from different cities. Every page has a unique title, meta description and H1 heading. A basic crawl might suggest that the pages are in good shape.

Now read the pages side by side. If the city name is the only meaningful difference, a traveller from Kochi gets the same advice as someone leaving from Delhi. Neither learns which airport to use, whether a connection is necessary or how departure times affect the first day of the trip.

An AI assistant can group pages with similar copy, point out missing details and suggest what to verify with the travel team. That gives the writer a much clearer brief.

## Can ChatGPT and Claude perform a complete SEO audit?

Both can help you work through a comprehensive audit. The scope depends on which pages they can access, the tools available in your account and the data you supply.

| What you want to know | What to provide |
|---|---|
| Does the page answer the visitor's question? | Page content, target queries and competing pages |
| Can search engines reach the page? | Crawl results, HTTP headers and robots.txt |
| Has Google indexed the URL? | The indexed result in Search Console URL Inspection |
| Are two pages competing? | Weekly query and URL data for the same market |
| Does the page generate enquiries? | Organic landing page and key event data from GA4 |

A visible noindex directive is evidence of a potential indexing problem. It cannot tell you whether Google has already processed the change. I check that separately before reporting a page as excluded.

## What the free SEO audit skill checks

### 1. Technical SEO

The audit reviews robots.txt, XML sitemaps, HTTP status codes, broken links, redirects, canonical tags and duplicate URL variations. It also checks site architecture, orphan pages, pagination, URL parameters, JavaScript rendering, mobile compatibility and structured data where evidence is available.

For example, a sitemap might contain old URLs that redirect to replacement pages. I check that the destinations are correct and update the sitemap and internal links to point directly to the preferred pages.

### 2. On-page SEO

I review the title, meta description, headings, URL, images and internal links alongside the purpose of each page. The skill also checks readability, outdated claims, keyword relevance and calls to action.

A title like "Our Services" tells a searcher very little. For a clinic that actually offers evening appointments in Kochi, a specific title could mention the service and location. Appointment hours belong on the page where patients can confirm them before booking.

### 3. Content quality and information gain

I use information gain to describe the useful details a reader gets from one page that they couldn't easily find in the other results I reviewed. It's an editorial assessment. I don't assign a numerical Google score.

Consider a guide to visiting Bali from India. Many articles cover popular attractions, visa requirements, hotels and the best time to visit. What else would help someone plan the trip?

- An itemised daily budget in rupees with the date and assumptions.
- Airport transfer options, realistic journey times and local transport apps.
- A comparison of Ubud, Kuta and Seminyak for different travel styles.
- Useful Indonesian phrases, common mistakes and a downloadable itinerary.

First-hand notes can explain which parts of the itinerary felt rushed and what you would change. Google's [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is a useful reference when deciding whether an article adds enough value.

### 4. Keyword cannibalisation

Suppose an agency has three pages with these addresses.

- `/seo-services-kerala/`
- `/best-seo-services-kerala/`
- `/seo-company-kerala/`

Similar URLs are a reason to investigate. I compare headings, body copy, internal links and the purpose of each page. Then I look at which URLs appeared for each query over time.

If a guide helps readers compare providers and a service page lets them request a quote, both may deserve to stay. If two pages offer the same service and repeatedly switch positions while combined clicks fall, I investigate whether a single stronger page would serve visitors better.

The options include rewriting the pages for different needs, improving internal links, merging useful content and redirecting redundant URLs. Canonical tags are appropriate for duplicate or equivalent versions.

### 5. Website speed and Core Web Vitals

I check mobile and desktop separately. These targets apply to the 75th percentile of real visits for each device group.

| Metric | What it measures | Good result |
|---|---|---|
| Largest Contentful Paint (LCP) | Loading speed | 2.5 seconds or less |
| Interaction to Next Paint (INP) | Responsiveness | 200 ms or less |
| Cumulative Layout Shift (CLS) | Visual stability | 0.1 or less |

The audit separates field data from Lighthouse lab tests. If field data is unavailable, a lab test can still reveal opportunities such as a large hero image, slow server response, unused JavaScript, render-blocking CSS or fonts that shift the layout.

### 6. Crawling and indexing

I separate discovery, crawling, rendering and indexing. A page might be missing from internal navigation, blocked by robots.txt, dependent on JavaScript or treated as a duplicate. Each problem calls for a different fix.

For pages marked "Discovered, currently not indexed" or "Crawled, currently not indexed", I inspect examples and compare them with indexed pages on the same template. A successful HTTP response alone cannot confirm indexing.

### 7. Google spam policy compliance

The skill looks for potential keyword stuffing, hidden links, doorway pages, copied content, scaled content abuse, deceptive redirects, site reputation abuse and misleading structured data.

Similar location pages deserve a closer look, especially when they all lead to the same destination and offer little local value. I also check whether each branch has genuinely different services, opening hours or booking arrangements before drawing a conclusion.

I evaluate AI-assisted content by its accuracy, purpose and usefulness. A suspected policy issue needs evidence, and a manual action needs confirmation in Search Console.

### 8. Backlinks and off-page SEO

With a backlink export, the skill can review referring domains, anchor text, lost links, unusual growth and opportunities to earn relevant mentions. I check the page linking to the website and the context of the link before deciding whether it looks suspicious.

An unfamiliar domain alone is a poor reason to disavow a backlink. I also look for useful links worth recovering, such as a tourism association linking to a hotel page that now returns a 404.

### 9. Experience, expertise, authority and trust

E-E-A-T stands for experience, expertise, authoritativeness and trustworthiness. I look for clear authorship, relevant credentials, business details, editorial standards, sources and first-hand examples.

For a healthcare article, I would check who reviewed the medical claims and when. For a local business, I would compare its contact details, opening hours and services with its Google Business Profile. These checks are qualitative.

### 10. Competitors and content opportunities

I compare pages that answer the same search query in the target market. I look at their format, structure, examples, topic coverage and internal links. I also record the questions and search features I can actually see.

Before suggesting a new article, I check whether an existing page could answer the question better. Each proposed topic should have a target audience, keywords, URL, outline, original contribution and a useful next step for readers.

## Download my free AI SEO audit skill

You can use the same core instructions in ChatGPT and Claude. The installation steps depend on your account and the options available in your workspace.

| Feature | Details |
|---|---|
| Skill | Advanced SEO Website Audit & Growth Strategist |
| Creator | Nicemon Jose |
| Version | 1.0 |
| Price | Free. Separate platform or SEO tool fees may apply. |
| Format | Markdown instructions and a packaged skill folder |
| Output | Interactive HTML report and 90-day action plan |

<div class="post-actions"><a class="btn btn-ember" href="/downloads/seo-website-audit.zip" download><span>Download the skill (ZIP)</span></a><a class="btn btn-line" href="/downloads/SKILL.md" download><span>Download SKILL.md only</span></a><a class="btn btn-line" href="/downloads/seo-audit-sample-report.html" target="_blank" rel="noopener"><span>Preview report</span></a></div>

## How to install the skill in ChatGPT

### Option 1. Use ChatGPT Skills

If your workspace supports custom skills, open Plugins, select Skills and choose Add. Select Upload from your computer and choose the supported skill package. Review the instructions before enabling it. Availability depends on your plan and workspace settings. OpenAI's help page currently lists Business, Enterprise, Healthcare and Edu. On other plans, use option 2 or 3.

### Option 2. Create a dedicated project

Create a project called SEO Website Audit. Add <a href="/downloads/SKILL.md" download>SKILL.md</a> as a project source, open Project Settings and paste the instructions below. I recommend a separate project for each client to keep their files and conversations together.

```text
Read SKILL.md before each audit and follow its methodology. Check current Google Search Central guidance. Show which URLs you tested and where data is missing. Generate a downloadable HTML report with prioritised fixes and a 90-day action plan.
```

### Option 3. Upload the instructions for one audit

Attach SKILL.md to a conversation that supports file uploads. Ask ChatGPT to read the file and follow it for this audit. You can use the audit prompt further down this page.

## How to install the skill in Claude

1. <a href="/downloads/seo-website-audit.zip" download>Download the skill package</a>. Keep the skill folder inside the ZIP file.
2. Sign in to Claude and open Plugins in the sidebar.
3. Select Add, then Upload plugin.
4. Choose the ZIP file and review the skill.
5. Check that it appears under your plugins and is enabled.

If the upload option is missing or the skill won't run, open Settings, then Capabilities, and turn on code execution and file creation. On Team and Enterprise plans, an organisation owner controls this.

If your sidebar still shows Customize, open Skills, select the plus button, choose Create skill and then Upload a skill. For a one-off review, you can also attach the Markdown instructions to a conversation that accepts files.

## How to run an audit in ChatGPT or Claude

### Step 1. Choose what to audit

Start with a domain, a section of the site or a single URL. For a large website, provide a crawl export and ask the assistant to tell you how many pages it actually reviewed.

### Step 2. Explain the business

For my own portfolio, I would use this brief.

| Input | My example |
|---|---|
| Website | [nicemonjose.com](https://nicemonjose.com/) |
| Business | SEO consulting and digital marketing |
| Market | Kerala, India |
| Audience | Business owners and marketing managers |
| Primary goal | Generate qualified SEO enquiries |

### Step 3. Upload the available evidence

Start with Search Console performance and indexing exports, an organic landing page report from GA4 and a recent crawl. Add PageSpeed reports, backlinks and your keyword list if available.

Remove credentials, personal information and confidential client details before uploading. Check the date range on each report so you know which periods can be compared.

### Step 4. Copy and customise this audit prompt

Replace the example URL and the fields in square brackets. Use the same brief in both platforms if you want to compare the results.

```text
Conduct a comprehensive website audit using the Advanced SEO Website Audit & Growth Strategist skill.

Website: https://example.com/
Business type: [Enter business type]
Target market: [Enter location and language]
Target audience: [Describe your customers]
Primary goal: Increase qualified organic enquiries.

Check current Google Search Essentials, spam policies and people-first content guidance. Review technical SEO, on-page SEO, content quality, information gain, keyword cannibalisation, crawling, indexing, PageSpeed, Core Web Vitals, spam risks, backlinks, E-E-A-T, competitor gaps and local SEO where relevant.

Use my uploaded files. State the pages reviewed, data sources, dates and gaps. Separate verified issues from possible issues. Do not invent traffic, rankings, search volumes, backlinks or indexing status.

For each issue, provide the affected URLs, evidence, impact, recommended fix, priority, estimated effort, responsible team and a test to confirm the fix.

Suggest content topics based on the gaps you find. Generate a self-contained, downloadable HTML report with a filterable dashboard and a 30-60-90 day action plan.
```

### Step 5. Review the HTML report

The report opens with an executive summary and a severity dashboard. The next sections cover detailed findings, keyword cannibalisation, content quality, technical fixes, competitor gaps and content strategy. A 90-day plan and final growth recommendations complete the ten sections.

Open the file in a browser, filter by priority and check each critical finding against the source. Before sharing it with a client, check that the report contains no private links or sensitive data. Use the print option to save a PDF for a meeting.

<div class="post-actions"><a class="btn btn-line" href="/downloads/seo-audit-sample-report.html" target="_blank" rel="noopener"><span>View the interactive SEO audit report example</span></a></div>

## A practical example from my portfolio

My website, nicemonjose.com, focuses on SEO consulting, [technical SEO](/services/technical-seo/), [local SEO](/services/local-seo/), Answer Engine Optimisation and Generative Engine Optimisation. My goal is to help business owners understand my work and decide whether to contact me.

Here's how I would use the audit to make three decisions about my website.

### Which page should answer a pricing question?

Someone searching for an SEO expert in Kottayam may be ready to shortlist a consultant. Someone searching for "how much does SEO cost in Kerala" may still be working out a budget.

I would check which page currently earns impressions for pricing queries. If my packages section already performs well, I would first consider expanding it. If visitors need a more detailed comparison, I could publish a guide explaining fees, additional costs and expected deliverables, then link it to my [SEO packages](/packages/).

### What would help a client compare packages?

A monthly fee tells someone how much they will pay. It leaves an important question open. What will they actually receive during the first month?

I could give readers a clearer answer by sharing these resources.

- A first-month SEO activity plan with owners and deadlines.
- An anonymised monthly report showing how I interpret results.
- A technical recommendation with a clear acceptance test.
- A sample content calendar and a list of inputs I need from the client.

### What should a visitor do after reading an article?

A reader who finishes an article about [why their website isn't ranking](/blog/why-your-website-isnt-ranking-on-google/) may want to investigate their own site. That is a natural place to offer the audit skill.

I would track downloads separately from consultation enquiries. If downloads increase while enquiries stay flat, I would check whether readers can easily find help interpreting the report. A download alone doesn't tell me that the reader is a potential client.

## ChatGPT or Claude for SEO audits

I would use the same website, prompt, date range and files in both platforms. Otherwise, a difference in available information could easily look like a difference in analytical ability.

| Audit task | ChatGPT | Claude |
|---|---|---|
| Content review | Provide page copy | Provide page copy |
| Technical analysis | Upload a crawl | Upload a crawl |
| Query performance | Supply Search Console data | Supply Search Console data |
| Competitor review | Enable research or provide pages | Enable research or provide pages |
| HTML report | Check file generation access | Check file generation access |
| Index status | Supply inspection results | Supply inspection results |

This is a checklist for comparing the two workflows. I haven't run a controlled head-to-head test. To choose between them, I would take the five highest-priority findings from each report and check them manually.

- Can I reproduce the issue on the named URL?
- Did the assistant explain which evidence supports the conclusion?
- Did it flag missing information or make assumptions?
- Can a developer or writer implement the recommendation?
- Does each fix include a clear way to verify it?

Five well-supported findings are more useful to me than a hundred generic suggestions.

## How to improve the accuracy of your audit

For a standard audit, I usually start with three months of performance data. For seasonal businesses such as travel agencies, hotels and online stores, I also compare the same period in the previous year where possible.

For cannibalisation analysis, provide the query and landing page together for each period. Separate spreadsheets listing popular queries and popular pages cannot tell you which URL appeared for a particular search.

## Which SEO data should you provide?

| Source | What to share | What it helps explain |
|---|---|---|
| Search Console | Queries, URLs, clicks, impressions and position | Search visibility and possible ranking opportunities |
| Google Analytics 4 | Organic landing pages and key events | Which visits led to enquiries |
| Screaming Frog | Status codes, canonicals, redirects and links | Technical issues across templates |
| PageSpeed Insights | Mobile and desktop reports | User experience and possible bottlenecks |
| Ahrefs or Semrush | Backlinks and competing pages | Link and keyword gaps |
| Google Trends | Relative interest over time | Seasonal changes in demand |
| XML sitemap | Submitted URL inventory | Missing or unsuitable entries |

### How to spot an opportunity in Search Console

The following figures are illustrative. They do not represent my website's performance.

| Keyword | Impressions | Clicks | Avg. position |
|---|---|---|---|
| SEO audit services Kerala | 5,200 | 78 | 8.4 |
| Technical SEO consultant | 3,800 | 42 | 11.2 |
| SEO packages Kerala | 4,500 | 36 | 9.6 |
| Local SEO expert Kottayam | 1,200 | 48 | 5.8 |

"SEO packages Kerala" received 36 clicks from 4,500 impressions. Divide 36 by 4,500 and multiply by 100 to get a click-through rate of 0.8%.

Before rewriting the title, I would check which URL appeared, whether it explains pricing and how results differ by device. I would also inspect the competing listings and any ads or search features taking up space.

If the wrong page appears, internal linking and page targeting may deserve attention first. If the right page appears but offers no clear pricing information, improving the page itself may be more useful.

## AI audits and traditional SEO tools

I use dedicated tools to gather evidence and AI to help interpret it. The distinction matters most when the site is large or a recommendation could affect many URLs.

| Task | AI audit skill | Dedicated tools |
|---|---|---|
| Crawling | Reviews accessible pages and supplied data | Discover URLs and record responses at scale |
| Keyword research | Groups terms by intent and suggests gaps | Provide search estimates and ranking histories |
| Backlink analysis | Interprets supplied links | Maintain independent link databases |
| Content review | Compares usefulness and missing details | Measure selected content and page signals |
| Reporting | Combines sources into a client action plan | Provide source metrics and exports |

## How I prioritise SEO issues

I consider how many people are affected, which business goal is at risk, how urgently the problem needs attention and how much work the fix requires.

| Priority | Example | Next action |
|---|---|---|
| Critical | Sitewide accidental noindex | Investigate immediately |
| High | Key service pages return server errors | Assign a developer and verify recovery |
| Medium | Two guides overlap and lack clear internal links | Review query data and revise the pages |
| Low | Minor metadata inconsistencies | Address in the next routine update |

A broken link buried in an older article may affect very few readers. A broken booking link on a busy hotel landing page could cost the business reservations today. The error label is identical, but the urgency is very different.

## Your 90-day SEO action plan

### Days 1 to 30. Resolve major blockers

- Record baseline clicks, impressions, enquiries and key page performance.
- Fix unintended crawl restrictions, noindex directives and server errors.
- Correct canonical conflicts, redirect problems and sitemap entries.
- Verify that priority pages and conversion forms work on mobile.

### Days 31 to 60. Improve existing pages

- Update important landing pages and correct outdated information.
- Resolve confirmed keyword overlap and improve contextual internal links.
- Add evidence, examples and useful structured data where eligible.
- Test calls to action and check that enquiry tracking works.

### Days 61 to 90. Expand organic visibility

- Publish content for verified gaps and link it to relevant service pages.
- Develop supporting guides, downloadable resources and practical tools.
- Pursue relevant editorial links and recheck website performance.
- Compare clicks, rankings and qualified enquiries over matched periods.

Bring urgent work forward whenever you find it. Each task should have an owner, a deadline and a way to check the result.

## Limitations of AI-powered SEO audits

An assistant may review only a sample of public pages, particularly on large sites or sites that rely heavily on JavaScript. Check the tested URL count before treating the findings as sitewide.

Private analytics, backlink databases and Search Console require authorised access or supplied reports. Verify keyword estimates and rankings at the source. Use URL Inspection to check what Google has indexed.

AI can also misunderstand business rules. Before deleting a page, redirecting it or changing a canonical or noindex directive, check its traffic, backlinks, purpose and intended destination. Record the current settings so you can reverse an incorrect change.

## Frequently asked questions

### Can ChatGPT perform an SEO audit for free?

You can start with page content and available reports. File uploads, browsing, custom skills and usage limits vary by account.

### Can Claude perform a technical SEO audit?

Claude can examine crawl exports, HTML, structured data and indexing reports. Ask it to list the URLs and checks it could actually review.

### Is the AI SEO audit skill free?

Yes. I'm sharing the core skill for free. AI subscriptions and third-party SEO tools may have separate charges.

### Can I use the same skill in ChatGPT and Claude?

The same Markdown instructions can guide both assistants. The steps for installing a reusable skill differ between platforms.

### Can AI identify keyword cannibalisation?

It can flag overlapping titles, queries and content. Review weekly query and URL data to see whether the pages genuinely compete.

### Can AI explain why my website is not ranking?

It can investigate likely causes, including indexing restrictions, weak content and search intent mismatches. Some questions require further evidence.

### Can I generate an HTML report?

Yes, where file generation is available. The skill includes an HTML template with a dashboard, findings and an implementation plan.

### Can AI replace Screaming Frog, Ahrefs or Semrush?

I still use dedicated tools for large crawls, backlink research and historical metrics. AI helps me interpret the results.

### How often should I audit my website?

I recommend a full audit every three to six months, with regular monitoring in between. Review the site again after a migration, [redesign](/blog/how-website-redesigns-impact-seo-rankings/) or major traffic drop.

### Do I need coding experience?

No. You can run the audit without programming knowledge. Ask a developer to review technical changes that could affect search visibility.

## Download my free AI SEO audit skill

If you're trying the skill for the first time, start with one page that matters to your business. Choose a page that receives visitors but generates fewer enquiries than you expect.

Give the assistant the page, its search queries and its conversion data. Ask for three findings you can verify. Then choose one change, record the date and check the results after the page has been crawled again.

Once you're comfortable with that process, expand the audit to the rest of the website.

<div class="post-actions"><a class="btn btn-ember" href="/downloads/seo-website-audit.zip" download><span>Download the skill (ZIP)</span></a><a class="btn btn-line" href="/downloads/SKILL.md" download><span>Download SKILL.md only</span></a><a class="btn btn-line" href="/downloads/seo-audit-sample-report.html" target="_blank" rel="noopener"><span>View sample HTML report</span></a></div>

I welcome feedback from anyone using the skill. If you need help checking a recommendation or building an organic growth strategy for your business, you can [get in touch with me](/contact/).

## Useful references

- [Google Search Central: Creating helpful and reliable content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search Central: Technical requirements](https://developers.google.com/search/docs/essentials/technical)
- [Google Search Central: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google Search Console: URL Inspection](https://support.google.com/webmasters/answer/9012289)
- [Web.dev: Core Web Vitals](https://web.dev/articles/vitals)
- [OpenAI: Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)
- [OpenAI: Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [Claude Help Center: Using skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
