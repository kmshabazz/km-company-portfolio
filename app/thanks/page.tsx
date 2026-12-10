import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../site-header";
import { LeadEvent } from "./lead-event";

export const metadata: Metadata = {
 title: "Thanks | KM & Company",
 description: "Your inquiry was sent to KM & Company.",
 robots: { index: false, follow: true },
 alternates: { canonical: "/thanks" },
};

export default function ThanksPage() {
 return <main>
  <SiteHeader />
  <LeadEvent />
  <section className="hero"><div className="container hero-inner services-hero">
   <p className="overline hero-overline"><span className="small-line"/> INQUIRY RECEIVED</p>
   <h1>Thanks. <em>We got it.</em></h1>
   <p className="hero-description">We read every inquiry and will reply with next steps, or an honest answer if we&apos;re not the right fit.</p>
   <div className="actions"><Link className="btn light" href="/services">See Our Services <span>↗</span></Link><Link className="text-link inverse" href="/#work">See the Work <span>↗</span></Link></div>
  </div></section>
 </main>;
}
