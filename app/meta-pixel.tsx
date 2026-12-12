"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** KM & Company Website dataset in Meta Events Manager. Empty = pixel off. */
export const META_PIXEL_ID = "1151497814459279";

type Fbq = (...args: unknown[]) => void;
type PixelWindow = Window & { fbq?: Fbq };

/** Meta's base code: queues calls until fbevents.js loads, then inits and sends the first PageView. Safe to call often. */
function loadPixel(): Fbq | undefined {
 if (!META_PIXEL_ID) return;
 const w = window as PixelWindow & { _fbq?: Fbq };
 if (w.fbq) return w.fbq;
 type Stub = Fbq & { callMethod?: Fbq; queue: unknown[]; push: Fbq; loaded: boolean; version: string };
 const n = function (...args: unknown[]) { if (n.callMethod) n.callMethod(...args); else n.queue.push(args); } as Stub;
 n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
 w.fbq = n; if (!w._fbq) w._fbq = n;
 const t = document.createElement("script");
 t.async = true; t.src = "https://connect.facebook.net/en_US/fbevents.js";
 document.head.appendChild(t);
 n("init", META_PIXEL_ID);
 n("track", "PageView");
 return n;
}

/** Send a standard or custom Meta event. Loads the pixel first if needed; no-op when the pixel is off. */
export function fbEvent(name: string, params: Record<string, unknown> = {}, eventId?: string, custom = false) {
 const fbq = loadPixel();
 if (!fbq) return;
 fbq(custom ? "trackCustom" : "track", name, params, eventId ? { eventID: eventId } : undefined);
}

/** Pages that count as someone looking at the work or the offer. */
function contentFor(path: string) {
 if (path.startsWith("/work/")) return { content_type: "case_study", content_name: path.slice(6) };
 if (path === "/work") return { content_type: "case_study_list", content_name: "work" };
 if (path === "/services") return { content_type: "services", content_name: "services" };
 return null;
}

/** Meta Pixel: PageView / ViewContent on every route change. */
export function MetaPixel() {
 const path = usePathname();
 const first = useRef(true);

 useEffect(() => {
  if (!META_PIXEL_ID) return;
  // Whatever loads the pixel first sends the landing PageView; send one per later navigation.
  const fbq = loadPixel();
  if (first.current) first.current = false;
  else fbq?.("track", "PageView");
  const content = contentFor(path);
  if (content) fbEvent("ViewContent", content);
 }, [path]);

 return META_PIXEL_ID ? <noscript><img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} /></noscript> : null;
}
