import type { ReactNode } from "react";
import Link from "next/link";
import "./home.css";
import { AdReel } from "./ad-reel";
import { ContactForm, InquireLink, type FocusSlug } from "./contact-form";
import { GrowthCheck } from "./growth-check";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const kaliLuxe = [
 ["Strategy", "Brand positioning and go-to-market"],
 ["Creative", "AI-made video and static ads"],
 ["Paid media", "Meta and Google Ads"],
 ["Sales", "Shopify store and Omnisend"],
 ["Measurement", "Analytics and profit reporting"],
];

const ways: { tone: string; title: string; copy: string; cta: string; focus: FocusSlug }[] = [
 { tone: "navy", title: "The full ecosystem", copy: "We plan it, build it, launch it and measure it. One team runs all five parts.", cta: "Build my system", focus: "ecosystem" },
 { tone: "blue", title: "Fix one part", copy: "Start with the weak spot: a GA4 audit, a True Profit Audit, new ads or a go-to-market plan.", cta: "Find my weak spot", focus: "first-project" },
 { tone: "pale", title: "Behind your agency", copy: "White label creative, paid media and reporting. You keep the client.", cta: "Partner with us", focus: "agency" },
];

const proof = [
 ["24.4M", "impressions on one five-week campaign"],
 ["10+ years", "in marketing and analytics"],
 ["18+", "brands supported"],
 ["Netflix", "featured our client Shabazz Seafood"],
];

const quotes = [
 { quote: "Kalifa has been great. Fast communication and easy to work with. Highly recommend her if you need someone who’s on top of their marketing program.", name: "Brendan Beasley", role: "5x Inc. 5000 Marketer" },
 { quote: "She created easy-to-understand real-time reports, explaining what to accelerate and where to pull back, dedicated to the project and results at hand.", name: "Vickie Chiappetti", role: "Retired B2B Digital Marketing Director" },
];

function WorkCard({ slug, media, name, metric, copy }: { slug: string; media: ReactNode; name: string; metric: string; copy: string }) {
 return <Link href={`/work/${slug}`} className="gx-work-card">
  {media}
  <h3>{name}</h3>
  <p className="gx-metric">{metric}</p>
  <p>{copy}</p>
  <span className="gx-more">Read the case study</span>
 </Link>;
}

export default function Home() {
 return <main id="top" className="gx">
  <SiteHeader />

  <section className="gx-hero"><div className="gx-wrap">
   <div>
    <h1>Growth gets lost between the pieces. <em>We connect them.</em></h1>
    <p>KM &amp; Company is a growth ecosystem for DTC brands and agencies: strategy, creative, paid media, sales and measurement, all working together.</p>
    <div className="gx-hero-actions"><a href="#check" className="gx-btn gx-btn-gold">Find my weak spot</a><a href="#work" className="gx-more">See the work</a></div>
   </div>
   <Link href="/work/kali-luxe" className="gx-hero-proof">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/media/ad-routine.jpg" alt="Kali Luxe ad: a hand reaching for a jar of cream" width={360} height={640} />
    <span><small>Kali Luxe store conversion rate</small><strong>0.67% → 1.65%</strong></span>
   </Link>
  </div></section>

  <GrowthCheck />

  <section className="gx-case" id="work" aria-labelledby="work-heading"><div className="gx-wrap gx-pad">
   <h2 id="work-heading">Here’s what connected looks like.</h2>
   <div className="gx-split">
    <AdReel />
    <div>
     <p className="gx-case-label">Kali Luxe store conversion rate</p>
     <p className="gx-case-number">0.67% → 1.65%</p>
     <p>Orders up 78%.</p>
     <dl>{kaliLuxe.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
     <Link href="/work/kali-luxe" className="gx-more">Read the case study</Link>
    </div>
   </div>
  </div></section>

  <section id="services" aria-labelledby="ways-heading"><div className="gx-wrap gx-pad">
   <h2 id="ways-heading">Start with one piece or the whole thing.</h2>
   <div className="gx-ways">{ways.map(w => <article key={w.title} data-tone={w.tone}><h3>{w.title}</h3><p>{w.copy}</p><InquireLink focus={w.focus} className={`gx-btn ${w.tone === "navy" ? "gx-btn-gold" : "gx-btn-navy"}`}>{w.cta}</InquireLink></article>)}</div>
   <Link href="/services" className="gx-more">See every service</Link>
  </div></section>

  <section className="gx-proof" aria-label="Results"><dl className="gx-wrap">{proof.map(([n, l]) => <div key={n}><dt>{n}</dt><dd>{l}</dd></div>)}</dl></section>

  <section aria-labelledby="more-heading"><div className="gx-wrap gx-pad">
   <h2 id="more-heading">More of our work.</h2>
   <div className="gx-work">
    <WorkCard slug="open-enrollment-campaign-2026" name="Open Enrollment 2026" metric="24.4M" copy="Impressions, delivered two days early and within the final budget cap." media={<div className="gx-goal"><span>Goal: 23M impressions</span><div><i aria-hidden="true" /><p><span>Delivered: 24.4M</span><span>106% of goal</span></p></div><span>Five weeks, three ad platforms</span></div>} />
    <WorkCard slug="shabazz-seafood" name="Shabazz Seafood" metric="67,957" copy="Unique website visitors. Featured on Netflix in 2021." media={/* eslint-disable-next-line @next/next/no-img-element */ <img src="/media/shabazz-shrimp.jpg" alt="Plate of fried shrimp and fries from Shabazz Seafood" loading="lazy" />} />
   </div>
   <p className="gx-also">Also: <Link href="/work/yippee-tv">Yippee TV subscription tracking</Link> and <Link href="/work/travel-her-way">Travel Her Way lead tracking</Link></p>
  </div></section>

  <section className="gx-quotes" id="testimonials" aria-label="Client feedback"><div className="gx-wrap gx-pad">
   <figure className="gx-quote-big"><blockquote>“She is very knowledgeable and was a great partner throughout the campaign.”</blockquote><figcaption><strong>Upwork client</strong>, paid campaign. Five stars.</figcaption></figure>
   <div>{quotes.map(q => <figure key={q.name}><blockquote>“{q.quote}”</blockquote><figcaption><strong>{q.name}</strong>{q.role}</figcaption></figure>)}</div>
  </div></section>

  <section id="about" aria-labelledby="about-heading"><div className="gx-wrap gx-pad gx-about">
   <h2 id="about-heading">Enterprise rigor. Operator mindset.</h2>
   <div>
    <p><a href="https://kalifashabazz.com">Kalifa Shabazz</a> is a Gates Millennium Scholar. The scholarship, funded by the Bill &amp; Melinda Gates Foundation to recognize academic excellence and leadership, covered the full cost of all three of her degrees.</p>
    <p>She holds a Bachelor of Science in Biology from the historic Howard University, a Master of Science in Biomedical Science from Barry University, and a Master of Science in Genetics and Molecular Biology from Emory University. She further expanded her technical expertise through postgraduate studies in Artificial Intelligence and Machine Learning at the University of Texas at Austin.</p>
    <p>Her academic foundation, scientific training and intellectual curiosity underpin her ability to solve complex problems, think strategically and connect data to meaningful business outcomes.</p>
    <p>Drawing on enterprise experience at Live Nation Entertainment, Honeywell and Strategic Education, Kalifa brings scientific rigor, technical expertise and strategic intelligence to KM &amp; Company, helping DTC brands and agencies build reliable measurement systems, leverage AI and drive sustainable growth.</p>
    <p className="gx-press">Featured in <a href="https://www.netflix.com/title/81223142" rel="noopener" target="_blank">Netflix’s Fresh, Fried &amp; Crispy</a>, <a href="https://savannahmagazine.com/taste/shabazz-serves-up-a-supreme-sandwich/" rel="noopener" target="_blank">Savannah Magazine</a>, <a href="https://www.savannahtribune.com/articles/kalifa-madeena-shabazz-completes-graduate-studies-at-emory/" rel="noopener" target="_blank">The Savannah Tribune</a> and <a href="https://thesouthernfork.libsyn.com/239-kalifa-shabazz-shabazz-seafood-savannah-ga" rel="noopener" target="_blank">The Southern Fork</a>.</p>
   </div>
  </div></section>

  <section className="gx-contact" id="contact" aria-labelledby="contact-heading"><div className="gx-wrap gx-pad gx-contact-grid">
   <div>
    <h2 id="contact-heading">Let’s connect your growth.</h2>
    <p>We’ll tell you honestly whether we can help.</p>
    <p className="gx-direct"><a href="tel:+12132937098">(213) 293-7098</a><a href="mailto:info@kmandcompany.com">info@kmandcompany.com</a></p>
   </div>
   <ContactForm source="home" short />
  </div></section>
  <SiteFooter />
 </main>;
}
