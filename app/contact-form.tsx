"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const focusOptions = [
 { slug: "ecosystem", label: "The full growth ecosystem" },
 { slug: "strategy", label: "Go-to-Market Strategy" },
 { slug: "creative", label: "Creative & AI-Enabled Execution" },
 { slug: "acquisition", label: "Acquisition & Revenue Growth" },
 { slug: "measurement", label: "Measurement & Growth Intelligence" },
 { slug: "agency", label: "Agency Partnerships" },
 { slug: "white-label", label: "Agency white label" },
 { slug: "first-project", label: "A first project (audit or reporting setup)" },
 { slug: "not-sure", label: "Not sure yet" },
] as const;

export type FocusSlug = (typeof focusOptions)[number]["slug"];

const EVENT = "km-inquire";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Push an event to the GTM dataLayer. */
export function track(event: string, params: Record<string, unknown> = {}) {
 const w = window as DataLayerWindow;
 w.dataLayer = w.dataLayer || [];
 w.dataLayer.push({ event, ...params });
}

/** A link that scrolls to the contact form on this page and preselects a focus area. */
export function InquireLink({ focus, className, children }: { focus: FocusSlug; className?: string; children: ReactNode }) {
 return <a
  href={`#inquire-${focus}`}
  className={className}
  onClick={e => {
   e.preventDefault();
   history.replaceState(null, "", `#inquire-${focus}`);
   window.dispatchEvent(new CustomEvent<FocusSlug>(EVENT, { detail: focus }));
  }}
 >{children}</a>;
}

/** `short` drops company and website and makes the message optional. */
export function ContactForm({ source, short = false }: { source: string; short?: boolean }) {
 const [focus, setFocus] = useState("");
 const formRef = useRef<HTMLFormElement>(null);
 const [origin, setOrigin] = useState("https://www.kmandcompany.com");
 const focusSlug = focusOptions.find(o => o.label === focus)?.slug ?? "";

 useEffect(() => { setOrigin(location.origin); }, []);

 useEffect(() => {
  const apply = (slug: string | null | undefined) => {
   const match = focusOptions.find(o => o.slug === slug);
   if (!match) return;
   setFocus(match.label);
   formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
   window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true }), 500);
  };
  const fromHash = () => { const m = location.hash.match(/^#inquire-(.+)$/); if (m) apply(m[1]); };
  const onEvent = (e: Event) => apply((e as CustomEvent<string>).detail);
  fromHash();
  window.addEventListener("hashchange", fromHash);
  window.addEventListener(EVENT, onEvent);
  return () => { window.removeEventListener("hashchange", fromHash); window.removeEventListener(EVENT, onEvent); };
 }, []);

 return <form ref={formRef} id="inquiry-form" className="lead-form" action="https://formsubmit.co/info@kmandcompany.com" method="POST" onSubmit={() => track("form_submit_attempt", { form_source: source, service_focus: focusSlug })}>
  <input type="hidden" name="_subject" value="New KM & Company website inquiry"/>
  <input type="hidden" name="_captcha" value="true"/>
  <input type="hidden" name="_template" value="table"/>
  <input type="hidden" name="source_page" value={source}/>
  <input type="hidden" name="_next" value={`${origin}/thanks?source=${encodeURIComponent(source)}&focus=${encodeURIComponent(focusSlug)}`}/>
  <div className="form-row"><label>{short ? "Your name" : "YOUR NAME"} <input name="name" type="text" autoComplete="name" required placeholder="Full name"/></label><label>{short ? "Work email" : "WORK EMAIL"} <input name="email" type="email" autoComplete="email" required placeholder="you@company.com"/></label></div>
  {!short && <div className="form-row"><label>COMPANY <input name="company" type="text" required placeholder="Company name"/></label><label>WEBSITE <input name="website" type="url" placeholder="https://"/></label></div>}
  <label>{short ? "What do you need?" : "WHAT ARE YOU LOOKING TO BUILD?"}<select name="service" required value={focus} onChange={e => setFocus(e.target.value)}><option value="" disabled>Select an area of focus</option>{focusOptions.map(o => <option key={o.slug} value={o.label}>{o.label}</option>)}</select></label>
  <label>{short ? "Anything we should know? (optional)" : "TELL US ABOUT YOUR PROJECT"} <textarea name="message" required={!short} rows={short ? 4 : 5} placeholder={short ? undefined : "What are your goals, challenges, and ideal timeline?"}/></label>
  <button className="btn submit" type="submit">Send Inquiry <span>↗</span></button>
  <p className="form-note">By submitting, you agree to be contacted about your inquiry. No public pricing or obligation to proceed.</p>
 </form>;
}
