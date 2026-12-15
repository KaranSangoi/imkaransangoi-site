import type { Metadata } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import "./pilot.css";

const display = Newsreader({subsets:["latin"],weight:["400","500"],style:["normal","italic"],variable:"--font-display-next",display:"swap",preload:false});
const body = Manrope({subsets:["latin"],weight:["400","500","600","700"],variable:"--font-body-next",display:"swap"});

export const metadata:Metadata={metadataBase:new URL("https://imkaransangoi.com"),title:{default:"Karan Sangoi | Websites, Software & AI Automation",template:"%s — Karan Sangoi"},description:"Independent technology partner for websites, SaaS, MVPs, AI automation and customer acquisition improvements.",openGraph:{title:"Karan Sangoi | Websites, Software & AI Automation",description:"Good ideas. Real impact. Websites, product engineering and AI automation.",url:"https://imkaransangoi.com",siteName:"Karan Sangoi",type:"website",images:["/og-placeholder.svg"]}};
export default function RootLayout({children}:{children:React.ReactNode}){const schema={"@context":"https://schema.org","@type":"Person",name:"Karan Sangoi",url:"https://imkaransangoi.com",jobTitle:"Independent software developer and technology partner"};return <html lang="en" className={`${display.variable} ${body.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>{children}</body></html>}
