"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links=[{href:"/",label:"Home"},{href:"/projects",label:"Projects"},{href:"/experience",label:"Experience"},{href:"/about",label:"About"}];
export default function SiteNavigation(){const path=usePathname();return <nav aria-label="Main navigation" className="navlinks">{links.map(item=>{const active=item.href==="/"?path==="/":path===item.href||path.startsWith(item.href+"/");return <Link key={item.href} href={item.href} aria-current={path===item.href?"page":active?"location":undefined} className={active?"nav-active":undefined}>{item.label}</Link>})}<a href="/Resume.pdf" className="button primary" target="_blank" rel="noopener noreferrer">Résumé ↗</a></nav>}
