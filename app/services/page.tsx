import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactForm, InquireLink, type FocusSlug } from "../contact-form";
import { shareImage } from "../share-image";

const title = "Services | KM & Company";
const description = "Growth strategy, AI creative, paid media, measurement, GA4 audits and agency partnerships from KM & Company, tested on our own DTC brand first.";

export const metadata: Metadata = {
 title,
 description,
 alternates: { canonical: "/services" },
 openGraph: { title, description, url: "/services", siteName: "KM & Company", type: "website", images: [shareImage] },
 twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
};

type Offer = {
 id: string;
 title: string;
 tagline: string;
 body?: string;
 listHeading?: string;
 items?: (string | [string, string])[];
 tools?: string;
 bestFor?: string;
 cta?: { label: string; focus: FocusSlug };
};

type Pillar = {
 id: string;
 number: string;
 title: string;
 lead: string;
 leadEm: string;
 intro: string;
 items: string[];
 practice?: ReactNode;
 offers: Offer[];
 cta: { label: string; focus: FocusSlug };
};

const pillars: Pillar[] = [
 {
  id: "go-to-market-strategy",
  cta: { label: "Talk to us about strategy", focus: "strategy" },
  number: "01",
  title: "Go-to-Market Strategy",
  lead: "Know where to play",
  leadEm: "before you spend.",
  intro: "Market research, positioning and channel plans built around your goals and budget.",
  items: ["Audience and competitor research", "Positioning and messaging", "Channel mix, budget allocation and timing", "Campaign plans ready for approval before launch"],
  offers: [
   {
    id: "customer-competitor-intelligence",
    title: "Customer and Competitor Intelligence",
    tagline: "Know who is buying, why, and what the competition is missing.",
    body: "We mine reviews, purchase data and competitor ads to build a clear picture of your real customer and the gaps you can own.",
    listHeading: "What you get",
    items: ["Buyer profiles built from real reviews and purchase data", "Competitor teardowns on pricing, offers and positioning", "Offer and bundle ideas based on what the market already responds to", "A short list of ad angles ready to brief"],
    bestFor: "brands about to launch, reposition or rebuild their creative.",
   },
  ],
 },
 {
  id: "creative-ai-execution",
  cta: { label: "Talk to us about creative", focus: "creative" },
  number: "02",
  title: "Creative & AI-Enabled Execution",
  lead: "Assets built to launch",
  leadEm: "and built to test.",
  intro: "Campaign creative, landing pages and launch assets made quickly, with variations ready for every market and placement.",
  items: ["Static and video ad creative", "Market-by-market and audience-by-audience versions", "Landing pages and websites", "Launch-ready asset kits"],
  offers: [
   {
    id: "ai-creative-studio",
    title: "AI Creative Studio",
    tagline: "UGC style video and static ads, made with AI and directed by people who know what converts.",
    body: "Real creators are slow, expensive and hard to scale. We build consistent AI avatars for your brand and produce ads with them on a steady schedule: hooks, scripts, voiceover, captions and edits.",
    listHeading: "What you get",
    items: ["Custom AI avatars matched to your actual buyer", "UGC video ads: testimonials, myth busters, GRWM, story led miniseries", "Scripts written for every funnel stage, from cold traffic to retargeting", "Claims checked against your real ingredients and platform policies"],
    bestFor: "brands that need fresh creative every month without booking a shoot.",
   },
   {
    id: "ad-creative-testing",
    title: "Ad Creative Testing System",
    tagline: "Static ads built to be tested, not just to look good.",
    body: "Meta now groups similar ads together, so ten versions of the same layout count as one test. We build batches that are truly different: different formats, angles and audiences, each one tracked so you know which direction won.",
    listHeading: "What you get",
    items: ["A batch of visually distinct static ads per cycle", "Competitor and category research on formats already running and winning", "A running format ledger so new ads never repeat old ones", "Clear notes on what each ad is testing"],
    bestFor: "brands spending on Meta whose creative has gone stale.",
   },
   {
    id: "direct-response-copywriting",
    title: "Direct Response Copywriting",
    tagline: "Copy that sells without overpromising.",
    listHeading: "What you get",
    items: ["Meta and Google ad copy", "Product pages and landing pages", "Email and SMS campaigns", "Video descriptions written to be found and cited by AI search"],
    bestFor: "brands that need copy matched to their creative and their customer.",
   },
  ],
 },
 {
  id: "acquisition-revenue-growth",
  cta: { label: "Talk to us about paid media", focus: "acquisition" },
  number: "03",
  title: "Acquisition & Revenue Growth",
  lead: "Paid media that's built right",
  leadEm: "from day one.",
  intro: "Full campaign builds and management across Meta, Google and LinkedIn: setup, launch, optimization and scale.",
  items: ["Meta, Google Search and Display, and LinkedIn campaigns", "Lead generation and lead form campaigns", "Special ad category compliance (employment, financial)", "Funnels and lifecycle email", "Budget pacing and bid strategy"],
  practice: <>We built and launched a multi-market recruiting campaign across 6 cities in 3 states. It produced qualified leads on day one, with screening built into the lead form and every applicant combined into one file for the hiring team.</>,
  offers: [
   {
    id: "paid-media-management",
    title: "Paid Media Management",
    tagline: "Meta and Google Search, run with an analyst's discipline.",
    body: "We build and manage campaigns around one rule: change one thing at a time, and let the data finish talking before you act on it.",
    listHeading: "What you get",
    items: ["Meta campaign structure for cold, warm and retargeting audiences", "Google Search campaigns built on high intent keywords and tight negatives", "Kill and scale rules tied to your breakeven numbers", "Weekly reporting that says what changed and why"],
    bestFor: "DTC brands ready to spend with structure instead of guesswork.",
   },
  ],
 },
 {
  id: "measurement-growth-intelligence",
  cta: { label: "Talk to us about measurement", focus: "measurement" },
  number: "04",
  title: "Measurement & Growth Intelligence",
  lead: "One source",
  leadEm: "of truth.",
  intro: "Tracking you can trust, and reports people actually read.",
  items: ["Pixel, conversion and GA4 setup and validation", "UTM structure and attribution", "Cross-platform reporting that pulls every channel into one view", "Weekly performance reports with audience, device and regional insights", "Dashboards and data governance"],
  offers: [
   {
    id: "true-profit-audit",
    title: "True Profit Audit",
    tagline: "Find out what your ads are actually making.",
    body: "Platform dashboards count test orders, organic sales and duplicate conversions. We match ad reports against your real store orders, product costs and shipping, then show you your true ROAS, your breakeven point and which ads are carrying the account.",
    listHeading: "What you get",
    items: ["Order level reconciliation between Meta, Google and Shopify", "Breakeven ROAS and cost per purchase built from your real costs", "Tracking and pixel review, with fixes listed in priority order", "A plain language summary: keep, cut, scale"],
    bestFor: "founders who suspect their numbers look better than their bank account.",
   },
   {
    id: "ga4-audits",
    title: "GA4 Audits & Analytics Governance",
    tagline: "Reporting you can trust.",
    body: "We audit Google Analytics 4 setups, find what's distorting the numbers, and give teams the filters, dashboards and documentation to keep them clean.",
    listHeading: "What we do",
    items: [
     ["Property and tag audits", "map every tag and property collecting data, review configuration and sampling, and recommend a single source of truth."],
     ["Data quality diagnosis", "spot bot and automated traffic, tracking-plugin misconfigurations, self-referrals and hostname issues that inflate or distort reports."],
     ["Campaign attribution fixes", "find untagged paid social, email and QR traffic hiding in Referral and Direct, and set UTM naming standards agencies can follow."],
     ["Reporting filters and dashboards", "hostname and target-market filters, plus GA4 and Looker Studio dashboards built for monthly reporting."],
     ["Data gap documentation", "plain-English timelines explaining what changed, when, and which historical comparisons are still valid."],
     ["Governance packages", "tag consolidation plans, access governance, data governance documents for IT teams and partner agencies, and user access instructions."],
     ["Portal and app tracking specs", "sign-in and sign-up funnel tracking, including page views for screens that change without a reload."],
    ],
    tools: "GA4 · Google Tag Manager · Looker Studio · Tag Assistant / DebugView · UTM frameworks",
    cta: { label: "Book a GA4 audit", focus: "measurement" },
   },
  ],
 },
 {
  id: "agency-partnerships",
  cta: { label: "Partner with us", focus: "agency" },
  number: "05",
  title: "Agency Partnerships",
  lead: "Your bench,",
  leadEm: "without the hire.",
  intro: "We work behind your agency as your paid media specialist. You keep the client relationship, and we make sure the campaigns are set up right, tracked correctly and improving every week.",
  items: ["Pre-launch QA and launch-readiness reviews", "Ad account, billing and tracking audits", "Daily performance validation across platforms", "Weekly client-ready reporting", "Optimization and budget pacing", "Campaign builds when you need extra hands"],
  practice: <>As The Service Shop&apos;s paid media partner on a five-week public-sector open enrollment campaign, we delivered 24.4M impressions (106% of goal, two days early), 137K+ clicks and 94K landing page views across Meta, Google and LinkedIn. We finished inside the final budget cap. <Link href="/work/open-enrollment-campaign-2026" className="practice-link">See the case study →</Link></>,
  offers: [
   { id: "white-label-ai-creative", title: "White Label AI Creative", tagline: "Add AI UGC and static ad production to your offer without hiring a team.", body: "We produce under your brand, on your timeline, and your client never needs to know we exist." },
   { id: "ad-account-audits-reporting", title: "Ad Account Audits and Reporting", tagline: "A second set of eyes on your client accounts.", body: "We reconcile reporting, check tracking, QA campaign setups and build reports your clients can actually read." },
  ],
 },
];

const faqs: [string, string][] = [
 ["What does KM & Company do?", "We build growth systems for DTC brands and agencies: go-to-market strategy, AI-enabled ad creative, paid media on Meta, Google and LinkedIn, and the tracking and reporting that shows what is working. Every system was tested on our own DTC brand, Kali Luxe, first."],
 ["Who do you work with?", "Two groups. DTC brands that want one team to run growth from strategy to reporting, and agencies that need a paid media, analytics and QA partner working behind them."],
 ["What does a GA4 audit include?", "We map every tag and property collecting data, find what is distorting the numbers (bot traffic, self-referrals, hostname issues, untagged campaigns hiding in Referral and Direct), set UTM naming standards, and deliver filters, GA4 and Looker Studio dashboards, and plain-English documentation of any data gaps."],
 ["How do I know what my ads are actually making?", "Our True Profit Audit matches Meta and Google reports against your real Shopify orders, product costs and shipping. You get your true ROAS, your breakeven cost per purchase, and a keep, cut or scale call on each part of the account."],
 ["Which ad platforms do you manage?", "Meta, Google Search and Display, and LinkedIn, including lead generation campaigns and special ad categories such as employment and financial."],
 ["Do you work white label for agencies?", "Yes. We handle pre-launch QA, account and tracking audits, daily performance checks, weekly client-ready reporting and AI creative production under your brand. You keep the client relationship."],
 ["Where should I start?", "Most clients start with a Paid Media Audit or a Reporting Setup. Both are fixed-scope first projects that show how we work before you commit to a retainer."],
 ["How much do your services cost?", "Pricing depends on scope. We offer fixed-scope projects, monthly retainers and white label partnerships. Tell us what you need and we will tell you honestly whether we can help."],
];

const siteUrl = "https://www.kmandcompany.com";

const faqSchema = {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

const startHere = [
 { title: "Paid Media Audit", copy: "A full review of your ad accounts, tracking and campaign setup. You get a clear list of what's broken, what's wasting spend and what to fix first." },
 { title: "Reporting Setup", copy: "We connect your platforms and GA4 into one weekly report your team or client can rely on." },
];

const engagements = [
 ["Projects", "a single audit, research report or creative batch with a fixed scope."],
 ["Monthly retainers", "ongoing creative, media management or reporting."],
 ["White label partnerships", "steady production capacity for agencies."],
];

function OfferCard({ o }: { o: Offer }) {
 const hasDetails = Boolean(o.items);
 return <article className="service offer" id={o.id} aria-labelledby={`${o.id}-heading`}>
  <h3 id={`${o.id}-heading`}>{o.title}</h3>
  <p className="service-desc">{o.tagline}</p>
  {!hasDetails && o.body && <p>{o.body}</p>}
  {o.bestFor && <p className="offer-meta"><strong>Best for:</strong> {o.bestFor}</p>}
  {hasDetails && <details className="offer-details">
   <summary>See what&apos;s included</summary>
   {o.body && <p>{o.body}</p>}
   <h4 className="offer-label">{o.listHeading}</h4>
   <ul>{o.items!.map(item => typeof item === "string" ? <li key={item}>{item}</li> : <li key={item[0]}><strong>{item[0]}:</strong> {item[1]}</li>)}</ul>
   {o.tools && <p className="offer-meta"><strong>Tools:</strong> {o.tools}</p>}
  </details>}
  {o.cta && <InquireLink focus={o.cta.focus} className="btn service-cta">{o.cta.label} <span aria-hidden="true">↗</span></InquireLink>}
 </article>;
}

export default function ServicesPage() {
 const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "KM & Company services",
  itemListElement: pillars.flatMap(p => p.offers).map((o, i) => ({
   "@type": "ListItem",
   position: i + 1,
   item: {
    "@type": "Service",
    name: o.title,
    description: o.body ? `${o.tagline} ${o.body}` : o.tagline,
    url: `${siteUrl}/services#${o.id}`,
    provider: { "@type": "Organization", name: "KM & Company", url: siteUrl },
   },
  })),
 };
 return <main>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <SiteHeader current="/services" />

  <section className="hero"><div className="container hero-inner services-hero">
   <p className="overline hero-overline"><span className="small-line"/> SERVICES</p>
   <h1>Growth that&apos;s <em>connected.</em></h1>
   <p className="hero-description">Most businesses don&apos;t need more marketing. They need the pieces working together. We plan, build, launch and measure as one system, so you know what&apos;s working and why.</p>
   <div className="ways">
    <p className="ways-title">Two ways to work with us:</p>
    <ul>
     <li><strong>For businesses:</strong> we run your growth system from strategy to reporting.</li>
     <li><strong>For agencies:</strong> we plug into your team as your paid media, analytics and QA partner.</li>
    </ul>
   </div>
   <div className="actions"><a className="btn light" href="#contact">Start a Conversation <span>↗</span></a><Link className="text-link inverse" href="/#work">See the Work <span>↗</span></Link></div>
  </div></section>

  <section className="overview" aria-labelledby="overview-heading"><div className="container">
   <p className="eyebrow" id="overview-heading">WHAT WE OFFER</p>
   <ul className="overview-grid">{pillars.map(p => <li key={p.id}><a href={`#${p.id}`}><span className="overview-num">{p.number}</span><strong>{p.title}</strong><span className="overview-line">{p.lead} {p.leadEm}</span><span className="overview-go" aria-hidden="true">↓</span></a></li>)}</ul>
  </div></section>

  <section className="section expertise" aria-labelledby="start-heading"><div className="container">
   <div className="section-heading"><div><p className="eyebrow">FIRST PROJECTS</p><h2 id="start-heading">Start <em>here.</em></h2></div><p>Good first projects, and an easy way to see how we work before committing to a retainer.</p></div>
   <div className="services-grid">{startHere.map(s => <article className="service offer" key={s.title}><h3>{s.title}</h3><p>{s.copy}</p></article>)}</div>
   <InquireLink focus="first-project" className="btn service-cta">Start with a first project <span aria-hidden="true">↗</span></InquireLink>
  </div></section>

  <section className="feature" aria-labelledby="proof-heading"><div className="container feature-grid">
   <div><p className="eyebrow light-eyebrow">TESTED FIRST</p><h2 id="proof-heading">Services built inside <em>a real brand.</em></h2></div>
   <div className="feature-copy"><p className="large">Every service here was tested on our own money first.</p><p>We built and ran Kali Luxe, a DTC body care brand, from the creative to the ad accounts to the tracking. Now we run those same systems for brands and agencies.</p></div>
  </div></section>


  <div className="container">
   {pillars.map(p => <section className="pillar" id={p.id} key={p.id} aria-labelledby={`${p.id}-heading`}>
    <div className="case-story-row pillar-head">
     <p className="eyebrow">{p.number} / SERVICE</p>
     <div>
      <h2 id={`${p.id}-heading`}>{p.title}</h2>
      <p className="pillar-lead">{p.lead} <em>{p.leadEm}</em></p>
      <p>{p.intro}</p>
      <ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul>
      {p.practice && <div className="in-practice"><span>IN PRACTICE</span><p>{p.practice}</p></div>}
      <InquireLink focus={p.cta.focus} className="btn service-cta pillar-cta">{p.cta.label} <span aria-hidden="true">↗</span></InquireLink>
     </div>
    </div>
    <div className="services-grid offer-grid">{p.offers.map(o => <OfferCard o={o} key={o.id} />)}</div>
   </section>)}
  </div>


  <section className="section" aria-labelledby="work-together-heading"><div className="container about-grid">
   <div><p className="eyebrow">ENGAGEMENTS</p><h2 id="work-together-heading">How we work <em>together.</em></h2></div>
   <div>
    <div className="values">{engagements.map(([name, text]) => <div key={name}><strong>{name}</strong><span>{text}</span></div>)}</div>
    <p className="large-dark services-pricing">Pricing depends on scope. Tell us where you are stuck and we will tell you honestly whether we can help.</p>
   </div>
  </div></section>

  <section className="section faq" aria-labelledby="faq-heading"><div className="container">
   <div className="section-heading"><div><p className="eyebrow">FAQ</p><h2 id="faq-heading">Common <em>questions.</em></h2></div><p>Straight answers about what we do, who we work with and where to start.</p></div>
   <div className="faq-list">{faqs.map(([q, a]) => <div className="faq-item" key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
  </div></section>

  <section className="contact section" id="contact" aria-labelledby="cta-heading"><div className="container"><div className="contact-heading"><p className="eyebrow light-eyebrow">START A CONVERSATION</p><h2 id="cta-heading">Ready to build your <em>growth system?</em></h2><p>Tell us where you are stuck and we will tell you honestly whether we can help.</p></div><div className="contact-grid"><div className="contact-methods"><p className="eyebrow light-eyebrow">PREFER TO TALK?</p><a className="phone" href="tel:+12132937098">(213) 293-7098 <span>↗</span></a><p>Call us to discuss your project.</p><p className="eyebrow light-eyebrow email-label">OR EMAIL</p><a className="email" href="mailto:info@kmandcompany.com">info@kmandcompany.com ↗</a></div><ContactForm source="services" /></div></div></section>
 </main>;
}
