"use client";

import { useRef, useState } from "react";
import { InquireLink, track, type FocusSlug } from "./contact-form";

const stages = [
 { name: "Strategy", line: "Who buys and why" },
 { name: "Creative", line: "Ads that earn attention" },
 { name: "Paid media", line: "The right people, reached" },
 { name: "Sales", line: "Pages, email and texts that sell" },
 { name: "Measurement", line: "Numbers you can trust" },
];

type Problem = { id: string; label: string; start: number; then: number[]; verdict: string; fix: string; focus: FocusSlug };

/** `start` and `then` are indexes into `stages`. */
const problems: Problem[] = [
 { id: "clicks_no_sales", label: "Clicks, but few sales", start: 3, then: [1, 4], focus: "acquisition", verdict: "Your ad and your page may be telling different stories.", fix: "We line up the ad, the offer, the page and the follow-up. Then we check that tracking counts every sale." },
 { id: "ads_cost_too_much", label: "Our ads cost too much", start: 1, then: [0, 2], focus: "creative", verdict: "More budget won’t save an ad people skip.", fix: "We find out what your buyers care about, make new ads around it, and move your budget to the winners." },
 { id: "no_repeat_customers", label: "Customers don’t come back", start: 3, then: [0, 4], focus: "acquisition", verdict: "Buying more traffic won’t bring customers back.", fix: "We build the emails, texts and offers that earn the next order, then measure what works." },
 { id: "numbers_dont_match", label: "Our numbers don’t match", start: 4, then: [2, 3], focus: "measurement", verdict: "Until the numbers are right, every decision is a guess.", fix: "We match your ad reports to real orders and fix the tracking before you spend more." },
 { id: "launching", label: "We’re launching something", start: 0, then: [1, 2, 3, 4], focus: "strategy", verdict: "Start with the buyer before the budget.", fix: "We choose the customer, message and channels. Then your ads, pages and tracking launch together." },
];

export function GrowthCheck() {
 const [id, setId] = useState(problems[0].id);
 const verdict = useRef<HTMLDivElement>(null);
 const p = problems.find(x => x.id === id)!;
 const pick = (next: Problem) => {
  setId(next.id);
  // On small screens, bring the answer into view if the tap left it below the fold.
  requestAnimationFrame(() => verdict.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  track("growth_check_select", { problem: next.id, start_stage: stages[next.start].name });
 };

 return <section className="gx-check" id="check" aria-labelledby="check-heading">
  <div className="gx-wrap gx-check-ask">
   <h2 id="check-heading">What’s slowing you down?</h2>
   <div className="gx-picks" role="group" aria-labelledby="check-heading">
    {problems.map(x => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => pick(x)}>{x.label}</button>)}
   </div>
  </div>
  <div className="gx-wrap gx-verdict" ref={verdict}>
   <div aria-live="polite"><p className="gx-verdict-head">{p.verdict}</p><p>{p.fix}</p></div>
   <InquireLink focus={p.focus} className="gx-btn gx-btn-navy">Fix this with us</InquireLink>
  </div>
  <ol className="gx-stages" aria-label="The growth ecosystem">
   {stages.map((s, i) => {
    const state = p.start === i ? "start" : p.then.includes(i) ? "then" : "idle";
    return <li key={s.name} data-state={state}><strong>{s.name}</strong><span>{s.line}</span>{state !== "idle" && <b>{state === "start" ? "Start here" : "Then connect this"}</b>}</li>;
   })}
  </ol>
 </section>;
}
