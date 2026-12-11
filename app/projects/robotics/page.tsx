import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../case-study";
import { caseStudies } from "../../case-study-data";
export const metadata:Metadata={title:"Robotics & Aerospace | Alex Pacheco Santiago"};
export default function Robotics(){const projects=caseStudies.slice(1,4);return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><nav aria-label="Robotics projects" className="mt-5 flex flex-wrap gap-2">{projects.map(p=><a key={p.id} href={`#${p.id}`} className="button">{p.title}</a>)}</nav>{projects.map((p,i)=><div key={p.id} className={i?"mt-16 border-t border-slate-200 pt-10":""}><CaseStudy data={p} headingLevel={i===0?1:2}/></div>)}<Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
