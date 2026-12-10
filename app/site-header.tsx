"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
 { href: "/#expertise", label: "Expertise" },
 { href: "/services", label: "Services" },
 { href: "/#approach", label: "Approach" },
 { href: "/#work", label: "Selected Work" },
 { href: "/#about", label: "About" },
];

export function SiteHeader({ current }: { current?: string }) {
 const [open, setOpen] = useState(false);

 useEffect(() => {
  if (!open) return;
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
  document.addEventListener("keydown", onKey);
  return () => document.removeEventListener("keydown", onKey);
 }, [open]);

 const close = () => setOpen(false);

 return <header className={`header${open ? " menu-open" : ""}`}>
  <div className="container nav">
   <Link className="wordmark" href="/" aria-label="KM & Company home" onClick={close}>KM <span>&</span> COMPANY<span className="wordmark-dot">.</span></Link>
   <nav aria-label="Main navigation" className="nav-links">
    {links.map(l => <Link key={l.href} href={l.href} aria-current={current === l.href ? "page" : undefined}>{l.label}</Link>)}
   </nav>
   <Link className="nav-contact" href="/#contact">Let's Talk <span>↗</span></Link>
   <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(o => !o)}>
    <span className="menu-bars" aria-hidden="true" />
   </button>
  </div>
  <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" hidden={!open}>
   <div className="container">
    {links.map(l => <Link key={l.href} href={l.href} onClick={close} aria-current={current === l.href ? "page" : undefined}>{l.label}</Link>)}
    <Link href="/#contact" className="mobile-menu-cta" onClick={close}>Let's Talk <span aria-hidden="true">↗</span></Link>
   </div>
  </nav>
 </header>;
}
