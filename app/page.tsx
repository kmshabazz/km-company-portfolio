import { services } from "./services-data";
import { SiteHeader } from "./site-header";
import { ContactForm } from "./contact-form";
const steps = [
  ["01","Diagnose","Assess the business, customer, competitive landscape, marketing performance, and existing technology."],
  ["02","Architect","Define the positioning, customer journey, channel strategy, creative direction, and measurement plan."],
  ["03","Build","Develop the approved assets, campaigns, funnels, automations, and analytics infrastructure."],
  ["04","Launch","Validate implementation, activate agreed channels, and establish performance baselines."],
  ["05","Optimize","Use real performance evidence to prioritize experiments and next-stage growth decisions."],
];
const testimonials: { quote:string; endorsed?:string[]; name:string; role:string; source:string }[] = [
 {
  "quote": "Kalifa was amazing to work with. She communicated clearly, delivered on timeline, and paid close attention to the details throughout every part of the work. When I followed up with questions, she responded quickly and thoughtfully, and always stayed solutions-oriented. 10/10!",
  "name": "Upwork client",
  "role": "GA4 + GTM Event Tracking Specialist",
  "source": "Upwork · ★ 5.0"
 },
 {
  "quote": "Kalifa was amazing! She is very knowledgeable and was a great partner throughout the campaign. I will definitely hire her again.",
  "name": "Upwork client",
  "role": "Digital Media Contractor for Paid Campaign",
  "source": "Upwork · ★ 5.0"
 },
 {
  "quote": "Kalifa has been great. Fast communication and easy to work with. Highly recommend her if you need someone who’s on top of their marketing program.",
  "name": "Brendan Beasley",
  "role": "5x Inc. 5000 Marketer",
  "source": "LinkedIn recommendation"
 },
 {
  "quote": "[Kalifa’s] expertise has been incredible and I especially appreciate all of the thorough documentation that will be helpful to us as we move forward. Thank you [Kalifa] for helping us build a dashboard, reports and documentation that will allow us much deeper insights into our digital presences and allow us to make much more informed decisions about them moving forward.",
  "name": "Client stakeholder",
  "role": "Analytics dashboard and reporting project",
  "source": "Client email"
 },
 {
  "quote": "I really appreciate [Kalifa’s] help, and [her] thoroughness and responsiveness over the last two weeks. I’m excited about the progress and appreciate [Kalifa] working through this with us and helping us understand as we’ve had questions through it all.",
  "name": "Client stakeholder",
  "role": "Analytics dashboard and reporting project",
  "source": "Client email"
 },
 {
  "quote": "She led the implementation of our Google Analytics platform to tell our story, the story of the success of our e-commerce platform. She created easy-to-understand real-time reports, explaining what to accelerate and where to pull back, dedicated to the project and results at hand. … Kalifa is an asset to the team.",
  "name": "Vickie Chiappetti",
  "role": "Retired B2B Digital Marketing Director",
  "source": "LinkedIn recommendation"
 },
 {
  "quote": "",
  "endorsed": [
   "Committed to Quality",
   "Solution Oriented",
   "Detail Oriented"
  ],
  "name": "Upwork client",
  "role": "GA4 & Google Tag Manager Audit and Funnel Reporting for Subscription Product",
  "source": "Upwork · ★ 5.0"
 }
];
type Study = { slug: string; category: string; title: string; heading: string; description: string; tags: string; metric?: string; metricLabel?: string };
const studies: Study[] = [
  { slug:"open-enrollment-campaign-2026", category:"AGENCY PARTNERSHIP / PAID MEDIA", title:"Open Enrollment 2026", heading:"Agency partner: running open enrollment ads for a public-sector benefits program", description:"Reach public-sector employees during a five-week open enrollment window.", tags:"Meta (Facebook and Instagram) · Google Search and Display · LinkedIn", metric:"24.4M", metricLabel:"impressions, 106% of goal, delivered two days early" },
  { slug:"shabazz-seafood", category:"DIGITAL MARKET DEVELOPMENT", title:"Shabazz Seafood", heading:"From local roots to Netflix recognition.", description:"Built website, content, paid social, and analytics foundations for a local food brand subsequently featured on Netflix’s Fresh, Fried & Crispy.", tags:"Website · Paid Social · Google Analytics · Netflix Feature", metric:"67,957", metricLabel:"unique website visitors, June 2020 to November 2026" },
  { slug:"kali-luxe", category:"360° GTM & DTC ECOMMERCE", title:"Kali Luxe", heading:"A 360° brand, acquisition & revenue operation.", description:"Built an end-to-end DTC system across positioning, Shopify, AI-assisted creative, Meta and Google Ads, Omnisend, analytics, and commercial performance analysis.", tags:"GTM · Shopify · Meta · Google · AI · Omnisend", metric:"0.67% → 1.65%", metricLabel:"store conversion rate, with orders up 78%" },
  { slug:"yippee-tv", category:"SUBSCRIPTION & ATTRIBUTION", title:"Yippee TV", heading:"A clearer view of the full subscriber journey.", description:"Aligned trial, purchase, revenue, and marketing measurement across GA4, Google Ads, and reporting to improve subscription funnel visibility.", tags:"GA4 · GTM · Google Ads · Looker Studio" },
  { slug:"travel-her-way", category:"LEAD-TO-REVENUE INFRASTRUCTURE", title:"Travel Her Way Collective", heading:"Connecting lead generation to customer action.", description:"Investigated discrepancies between Meta, CRM, and checkout measurement and strengthened purchase-event and conversion tracking across the funnel.", tags:"Meta Pixel · CAPI · CRM · Checkout" }
];
export default function Home() {
 return <main id="top">
  <SiteHeader />
  <section className="hero"><div className="container hero-inner">
   <p className="overline hero-overline"><span className="small-line"/> GO-TO-MARKET · GROWTH · INTELLIGENCE</p>
   <h1 className="hero-headline">Growth systems for DTC brands <em>and agencies.</em></h1>
   <div className="hero-bottom"><div><p className="hero-lede">We run paid media, AI creative and tracking for DTC brands and agencies, and we tested every system on our own brand first.</p><div className="actions"><a className="btn light" href="#contact">Start a Conversation <span>↗</span></a><a className="text-link inverse" href="/services">See Our Services <span>↗</span></a></div></div><div className="hero-mark" aria-hidden="true">K<span>M</span></div></div>
   <div className="hero-foot"><span>STRATEGY-LED</span><span>AI-ENABLED</span><span>MEASUREMENT-DRIVEN</span></div>
  </div></section>
  <section className="credentials" aria-label="Proof"><div className="container credentials-grid proof-grid"><p className="eyebrow">THE PROOF</p><div><strong>10+ years</strong><span>Across marketing, analytics & digital growth</span></div><div><strong>18+ brands</strong><span>Enterprise, agency, nonprofit & consumer environments</span></div><div><strong>24.4M</strong><span>Impressions delivered on a five-week open enrollment campaign</span></div><div><strong>Netflix-featured</strong><span>Client featured on Fresh, Fried &amp; Crispy (2021)</span></div></div></section>
  <section className="section intro"><div className="container intro-grid"><p className="eyebrow">01 / THE CHALLENGE</p><div><h2>More marketing doesn't always mean <em>more growth.</em></h2><p>Creative, advertising, technology, and analytics are often managed in silos. The result: fragmented execution, unclear attribution, and missed opportunities.</p><p className="intro-standout">We connect the pieces so strategy becomes action—and action becomes measurable insight.</p></div></div></section>
  <section className="section expertise" id="expertise"><div className="container"><div className="section-heading"><div><p className="eyebrow">02 / OUR EXPERTISE</p><h2>One connected<br/><em>growth operation.</em></h2></div><p>Built around the full customer journey. Designed for businesses that need more than disconnected marketing services.</p></div><div className="services-grid">{services.map(s=><article className="service" key={s.number}><span className="service-num">{s.number} / CAPABILITY</span><h3>{s.title}</h3><p className="service-desc">{s.desc}</p>{s.copy&&<p>{s.copy}</p>}<ul>{s.items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div></div></section>
  <section className="section testimonials" id="testimonials"><div className="container"><div className="section-heading"><div><p className="eyebrow">03 / CLIENT FEEDBACK</p><h2>In their<br/><em>own words.</em></h2></div><p>Recommendations and reviews from clients, agency partners, and colleagues.</p></div><div className="quote-grid">{testimonials.map((t,i)=><figure className="quote" key={i}>{t.quote?<blockquote>“{t.quote}”</blockquote>:<div><p className="quote-label">Endorsed by client</p><ul className="quote-tags">{t.endorsed?.map(x=><li key={x}>{x}</li>)}</ul></div>}<figcaption><strong>{t.name}</strong><span>{t.role}</span><span className="quote-source">{t.source}</span></figcaption></figure>)}</div></div></section>
  <section className="feature" id="system"><div className="container feature-grid"><div><p className="eyebrow light-eyebrow">04 / SIGNATURE ENGAGEMENT</p><h2>The GTM<br/><em>Growth System.</em></h2></div><div className="feature-copy"><p className="large">One strategy. One connected operating model.</p><p>Our signature engagement aligns market intelligence, positioning, launch-ready creative, acquisition infrastructure, and revenue measurement into a practical foundation for growth.</p><div className="feature-list"><div>01 <span>Market strategy & positioning</span></div><div>02 <span>Creative & launch infrastructure</span></div><div>03 <span>Acquisition & conversion systems</span></div><div>04 <span>Measurement & performance visibility</span></div><div>05 <span>Actionable growth roadmap</span></div></div><a className="btn light" href="#contact">Discuss Your Growth System <span>↗</span></a></div></div></section>
  <section className="section method" id="approach"><div className="container"><div className="section-heading"><div><p className="eyebrow">05 / OUR METHOD</p><h2>Built to launch.<br/><em>Designed to learn.</em></h2></div><p>A disciplined process that connects decisions, delivery, and outcomes—from the first diagnosis to ongoing improvement.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
  <section className="section work" id="work"><div className="container"><div className="section-heading"><div><p className="eyebrow">06 / SELECTED WORK</p><h2>Real challenges.<br/><em>Connected solutions.</em></h2></div><p>Selected consulting work across market development, acquisition infrastructure, and analytics. Results are described based on documented scope rather than promised growth.</p></div><div className="case-list">{studies.map((s,i)=><article className="case" key={s.title}><div className="case-index">0{i+1} <span>/ CASE STUDY</span></div><div><p className="eyebrow">{s.category}</p><h3>{s.title}</h3><h4>{s.heading}</h4>{s.metric&&<p className="case-metric"><strong>{s.metric}</strong><span>{s.metricLabel}</span></p>}<p>{s.description}</p><p className="case-tags">{s.tags}</p></div><a href={`/work/${s.slug}`} className="case-arrow" aria-label={`Read ${s.title} case study`}>↗</a><a href={`/work/${s.slug}`} className="case-read">Read Full Case Study →</a></article>)}</div></div></section>
    
  <section className="section founder" id="founder" aria-labelledby="founder-heading"><div className="container founder-grid">
   <div><p className="eyebrow">THE FOUNDER</p><h2 id="founder-heading">Kalifa <em>Shabazz.</em></h2><p className="founder-role">Founder, KM &amp; Company</p></div>
   <div>
    <p className="large-dark">Enterprise analytics by day. Operator by design.</p>
    <p>Kalifa brings enterprise analytics experience from Live Nation Entertainment, Honeywell and Strategic Education, and KM &amp; Company puts that measurement discipline to work for DTC brands and agencies.</p>
    <p>As the newest generation of the family behind Shabazz Seafood in Savannah, Kalifa built the restaurant&apos;s online presence and took the producer&apos;s call that led to its Netflix feature on Fresh, Fried &amp; Crispy (2021). Kalifa also founded Kali Luxe, the DTC brand where every KM &amp; Company system is tested first.</p>
    <ul className="founder-creds">
     <li><strong>Gates Millennium Scholar</strong><span>Full scholarship covering undergraduate and graduate degrees</span></li>
     <li><strong>Education</strong><span>B.S. Biology, Howard University · M.S. Biomedical Science, Barry University · M.S. Genetics &amp; Molecular Biology, Emory University · Post Graduate Program in AI &amp; Machine Learning, UT Austin</span></li>
     <li><strong>Certifications</strong><span>Google Analytics 4 · CompTIA Security+ · Splunk Core Certified User</span></li>
    </ul>
    <div className="founder-press"><p className="eyebrow">FEATURED IN</p><ul>
     <li><a href="https://www.netflix.com/title/81223142" rel="noopener" target="_blank">Netflix: Fresh, Fried &amp; Crispy</a></li>
     <li><a href="https://savannahmagazine.com/taste/shabazz-serves-up-a-supreme-sandwich/" rel="noopener" target="_blank">Savannah Magazine</a></li>
     <li><a href="https://www.savannahtribune.com/articles/kalifa-madeena-shabazz-completes-graduate-studies-at-emory/" rel="noopener" target="_blank">The Savannah Tribune</a></li>
     <li><a href="https://thesouthernfork.libsyn.com/239-kalifa-shabazz-shabazz-seafood-savannah-ga" rel="noopener" target="_blank">The Southern Fork podcast</a></li>
    </ul></div>
    <div className="actions founder-actions"><a className="text-link" href="https://kalifashabazz.com">kalifashabazz.com <span>↗</span></a><a className="text-link" href="https://www.linkedin.com/in/kalifashabazz/" rel="noopener" target="_blank">LinkedIn <span>↗</span></a></div>
   </div>
  </div></section>
  <section className="about section" id="about"><div className="container about-grid"><div><p className="eyebrow">07 / WHY KM & COMPANY</p><h2>Enterprise rigor.<br/><em>Operator mindset.</em></h2></div><div><p className="large-dark">Strategy alone doesn't deliver results. Neither does technology without a clear commercial purpose.</p><p>KM & Company brings together enterprise measurement experience, hands-on marketing execution, and AI-enabled workflows to build practical growth operations.</p><div className="values"><div><strong>Strategy before software.</strong><span>Start with the business question.</span></div><div><strong>Measurement by design.</strong><span>Build trustworthy signals from the outset.</span></div><div><strong>AI with human judgment.</strong><span>Speed and leverage with strategic oversight.</span></div></div></div></div></section>
  <section className="contact section" id="contact"><div className="container"><div className="contact-heading"><p className="eyebrow light-eyebrow">08 / START A CONVERSATION</p><h2>Your next stage of growth needs <em>more than another campaign.</em></h2><p>Tell us about your business and what you're working toward. We'll review your inquiry and follow up to discuss the right next step.</p></div><div className="contact-grid"><div className="contact-methods"><p className="eyebrow light-eyebrow">PREFER TO TALK?</p><a className="phone" href="tel:+12132937098">(213) 293-7098 <span>↗</span></a><p>Call us to discuss your project.</p><p className="eyebrow light-eyebrow email-label">OR EMAIL</p><a className="email" href="mailto:info@kmandcompany.com">info@kmandcompany.com ↗</a></div><ContactForm source="home" /></div></div></section>
  <footer><div className="container footer-inner"><div><a href="#top" className="wordmark">KM <span>&</span> COMPANY<span className="wordmark-dot">.</span></a><p>From strategy to revenue.</p><p>Founded by <a href="https://kalifashabazz.com">Kalifa Shabazz</a></p></div><div><a href="#expertise">Expertise</a><a href="/services">Services</a><a href="#approach">Approach</a><a href="#work">Work</a><a href="#contact">Contact</a></div><small>© 2026 KM & Company. All rights reserved.</small></div></footer>
 </main>
}