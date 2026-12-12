import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./theme.css";
import { LeadPopup } from "./lead-popup";
import { MetaPixel } from "./meta-pixel";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const GTM_ID = "GTM-KGBT5D25";

const siteUrl = "https://www.kmandcompany.com";
const title = "Paid Media, AI Creative & GA4 Tracking for DTC Brands | KM & Company";
const description = "Paid media, AI ad creative, GA4 tracking and go-to-market strategy for DTC brands and agencies, run as one connected growth ecosystem.";

export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title,
 description,
 alternates: { canonical: "/" },
 openGraph: { title, description, url: "/", siteName: "KM & Company", type: "website", locale: "en_US" },
 twitter: { card: "summary_large_image", title, description },
 robots: { index: true, follow: true },
};

const organizationSchema = {
 "@context": "https://schema.org",
 "@type": "Organization",
 name: "KM & Company",
 url: siteUrl,
 founder: {
  "@type": "Person",
  name: "Kalifa Shabazz",
  url: "https://kalifashabazz.com",
  sameAs: ["https://www.linkedin.com/in/kalifashabazz/"],
  award: "Gates Millennium Scholar",
  alumniOf: [
   { "@type": "CollegeOrUniversity", name: "Howard University" },
   { "@type": "CollegeOrUniversity", name: "Barry University" },
   { "@type": "CollegeOrUniversity", name: "Emory University" },
  ],
 },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en" className={inter.variable}><body>
  <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
  <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}</Script>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />{children}<LeadPopup /><MetaPixel /></body></html>;
}
