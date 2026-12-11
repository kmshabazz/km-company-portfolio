import type { Metadata } from "next";
import Link from "next/link";
import { shareImage } from "../share-image";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const title = "Case Studies | KM & Company";
const description = "Case studies in paid media, AI creative, ecommerce growth and GA4 tracking, including Kali Luxe, Shabazz Seafood and Yippee TV.";

export const metadata: Metadata = {
 title,
 description,
 alternates: { canonical: "/work" },
 openGraph: { title, description, url: "/work", siteName: "KM & Company", type: "website", images: [shareImage] },
 twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
};

const studies = [
 { slug: "kali-luxe", name: "Kali Luxe", type: "Full DTC growth", copy: "Positioning, storefront, AI creative, paid media, email and tracking, all connected.", result: "0.67% → 1.65%", note: "store conversion rate" },
 { slug: "open-enrollment-campaign-2026", name: "Open Enrollment 2026", type: "Paid media for an agency partner", copy: "Five weeks of Meta, Google and LinkedIn ads for a public-sector benefits program.", result: "24.4M", note: "impressions, 106% of goal" },
 { slug: "shabazz-seafood", name: "Shabazz Seafood", type: "Brand and digital presence", copy: "The website, social media and promotions behind a local restaurant later featured on Netflix.", result: "67,957", note: "unique website visitors" },
 { slug: "yippee-tv", name: "Yippee TV", type: "Subscription tracking", copy: "Trial starts, purchases and revenue brought into one view of the subscriber journey.", result: "One view", note: "from first visit to revenue" },
 { slug: "travel-her-way", name: "Travel Her Way Collective", type: "Lead tracking", copy: "Finding out why Meta and the CRM reported different lead counts.", result: "Gaps found", note: "between ads, CRM and checkout" },
];

/** Studies that live on Kalifa's personal portfolio. */
const portfolio = [
 { href: "https://kalifashabazz.com/work/liquidpower-measurement-system/", name: "LiquidPower", copy: "GA4 and Looker Studio reporting, documentation and QA across two web properties." },
 { href: "https://kalifashabazz.com/work/orimi-growth-infrastructure/", name: "ORIMI", copy: "Google Shopping and growth setup for a fine jewelry brand. All 171 product variants approved." },
 { href: "https://kalifashabazz.com/work/conversion-tracking-repair/", name: "Conversion tracking repair", copy: "Fixed double counting across analytics, CRM and ad platforms." },
 { href: "https://kalifashabazz.com/work/ai-enabled-analytics-operations/", name: "AI-enabled analytics", copy: "Reusable AI workflows for querying and checking data." },
];

export default function Work() {
 return <main><SiteHeader current="/work" />
  <section className="case-hero"><div className="container"><h1>Case studies</h1><p>What we built, what changed and the numbers behind it.</p></div></section>
  <section className="container study-list" aria-label="KM & Company case studies">
   {studies.map(s => <Link key={s.slug} href={`/work/${s.slug}`} className="study">
    <div><h2>{s.name}</h2><p className="study-type">{s.type}</p><p>{s.copy}</p></div>
    <div className="study-result"><strong>{s.result}</strong><span>{s.note}</span><span className="study-go">Read the case study</span></div>
   </Link>)}
  </section>
  <section className="expertise section" aria-labelledby="portfolio-heading"><div className="container">
   <div className="section-heading"><h2 id="portfolio-heading">More of Kalifa’s work</h2><p>These open on kalifashabazz.com.</p></div>
   <div className="services-grid study-more">{portfolio.map(p => <article key={p.href} className="service"><h3>{p.name}</h3><p>{p.copy}</p><a href={p.href} className="text-link">Read the case study</a></article>)}</div>
  </div></section>
  <section className="contact section"><div className="container"><h2>Let’s connect your growth.</h2><div className="actions"><Link href="/#contact" className="btn light">Let’s talk</Link><a href="tel:+12132937098" className="text-link inverse">Call (213) 293-7098</a></div></div></section>
  <SiteFooter />
 </main>;
}
