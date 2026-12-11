import Link from "next/link";

export function SiteFooter() {
 return <footer className="site-footer"><div className="container"><span>© 2026 KM &amp; Company</span><nav aria-label="Footer"><Link href="/services">Services</Link><Link href="/#work">Work</Link><Link href="/#about">About</Link><a href="https://www.linkedin.com/in/kalifashabazz/" rel="noopener" target="_blank">LinkedIn</a></nav><span>Founded by <a href="https://kalifashabazz.com">Kalifa Shabazz</a></span></div></footer>;
}
