"use client";

import { useEffect, useRef, useState } from "react";

const ads = [
 { src: "/media/ad-bathroom", alt: "Kali Luxe ad: two women talking in a bathroom about a jar of cream" },
 { src: "/media/ad-routine", alt: "Kali Luxe ad: a hand reaching for a jar of cream on a nightstand" },
 { src: "/media/ad-trip", alt: "Kali Luxe ad: two friends opening a gift bag in a living room" },
];

/** Muted looping ad clips. They load and play only on screen, and stay paused for people who prefer reduced motion. */
export function AdReel() {
 const ref = useRef<HTMLDivElement>(null);
 const [playing, setPlaying] = useState(false);
 const userPaused = useRef(false);

 const set = (on: boolean) => {
  ref.current?.querySelectorAll("video").forEach(v => { if (on) v.play().catch(() => {}); else v.pause(); });
  setPlaying(on);
 };

 useEffect(() => {
  const el = ref.current;
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver(([e]) => { if (!userPaused.current) set(e.isIntersecting); }, { threshold: 0.35 });
  io.observe(el);
  return () => io.disconnect();
 }, []);

 return <div className="gx-reel" ref={ref}>
  <div>{ads.map(a => <video key={a.src} src={`${a.src}.mp4`} poster={`${a.src}.jpg`} aria-label={a.alt} width={360} height={640} muted loop playsInline preload="none" />)}</div>
  <button type="button" onClick={() => { userPaused.current = playing; set(!playing); }}>{playing ? "Pause ads" : "Play ads"}</button>
 </div>;
}
