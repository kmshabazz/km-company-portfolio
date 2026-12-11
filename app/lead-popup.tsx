"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "./contact-form";

const KEY = "km_lead_popup";
const SNOOZE_DAYS = 14;
const DELAY_MS = 25000;
const SCROLL_SHARE = 0.5;

/** Seen recently, or already sent: don't show again. */
function blocked() {
 try {
  const v = localStorage.getItem(KEY);
  if (!v) return false;
  if (v === "sent") return true;
  return Date.now() - Number(v) < SNOOZE_DAYS * 864e5;
 } catch { return false; }
}

function remember(value: string) {
 try { localStorage.setItem(KEY, value); } catch {}
}

/** Lead popup: opens once on exit intent (desktop), half-page scroll or 25s, then stays away for 14 days. */
export function LeadPopup() {
 const path = usePathname();
 const [open, setOpen] = useState(false);
 const [origin, setOrigin] = useState("https://www.kmandcompany.com");
 const dialogRef = useRef<HTMLDivElement>(null);
 const lastFocus = useRef<HTMLElement | null>(null);
 const skip = path.startsWith("/thanks");

 useEffect(() => {
  setOrigin(location.origin);
  if (skip || blocked()) return;
  let done = false;
  const show = (trigger: string) => {
   if (done || blocked()) return;
   // Don't interrupt someone already filling in the contact form.
   if (document.activeElement?.closest("#inquiry-form")) return;
   done = true;
   lastFocus.current = document.activeElement as HTMLElement | null;
   remember(String(Date.now()));
   setOpen(true);
   track("lead_popup_view", { popup_trigger: trigger, page_path: location.pathname });
   cleanup();
  };
  const onLeave = (e: MouseEvent) => { if (e.clientY <= 0 && !e.relatedTarget) show("exit_intent"); };
  const onScroll = () => {
   const max = document.documentElement.scrollHeight - innerHeight;
   if (max > 0 && scrollY / max >= SCROLL_SHARE) show("scroll");
  };
  const timer = window.setTimeout(() => show("timer"), DELAY_MS);
  document.addEventListener("mouseout", onLeave);
  window.addEventListener("scroll", onScroll, { passive: true });
  function cleanup() {
   clearTimeout(timer);
   document.removeEventListener("mouseout", onLeave);
   window.removeEventListener("scroll", onScroll);
  }
  return cleanup;
 }, [skip]);

 useEffect(() => {
  if (!open) return;
  const prev = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  dialogRef.current?.querySelector<HTMLInputElement>("input[name=email]")?.focus();
  const onKey = (e: KeyboardEvent) => {
   if (e.key === "Escape") close("escape");
   if (e.key !== "Tab" || !dialogRef.current) return;
   const items = dialogRef.current.querySelectorAll<HTMLElement>("button, input, a[href]");
   const first = items[0], last = items[items.length - 1];
   if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  document.addEventListener("keydown", onKey);
  return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
 }, [open]);

 function close(how: string) {
  setOpen(false);
  track("lead_popup_close", { close_method: how });
  lastFocus.current?.focus?.();
 }

 if (!open || skip) return null;

 return <div className="lp-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) close("backdrop"); }}>
  <div ref={dialogRef} className="lp" role="dialog" aria-modal="true" aria-labelledby="lp-title" aria-describedby="lp-desc">
   <button type="button" className="lp-close" aria-label="Close" onClick={() => close("button")}>×</button>
   <p className="lp-eyebrow">Free tracking check</p>
   <h2 id="lp-title">Is your tracking lying to you?</h2>
   <p id="lp-desc" className="lp-desc">Send us your site. Within 2 business days we’ll email you the top 3 gaps we see in your Meta Pixel, CAPI and GA4 setup, and what each one is costing you.</p>
   <form className="lead-form lp-form" action="https://formsubmit.co/info@kmandcompany.com" method="POST" onSubmit={() => { remember("sent"); track("lead_popup_submit", { page_path: location.pathname }); }}>
    <input type="hidden" name="_subject" value="New KM & Company lead: free tracking check"/>
    <input type="hidden" name="_captcha" value="true"/>
    <input type="hidden" name="_template" value="table"/>
    <input type="hidden" name="source_page" value={`popup ${path}`}/>
    <input type="hidden" name="service" value="Free tracking check (popup)"/>
    <input type="hidden" name="_next" value={`${origin}/thanks?source=popup&focus=tracking-check`}/>
    <label>Work email <input name="email" type="email" autoComplete="email" required placeholder="you@company.com"/></label>
    <label>Website <input name="website" type="text" inputMode="url" autoComplete="url" required placeholder="yourbrand.com"/></label>
    <button className="btn submit" type="submit">Get my free check <span>↗</span></button>
    <p className="form-note">No spam. We only use this to send your check.</p>
   </form>
  </div>
 </div>;
}
