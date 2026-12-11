import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../case-study";
import { caseStudies } from "../../case-study-data";
export const metadata:Metadata={title:"Leica Biosystems Hardware Engineering | Alex Pacheco Santiago",description:"CS2 CAD and BOM recovery, production hardware verification and manufacturing drawings.",openGraph:{title:"Leica Biosystems — Scanner Hardware Engineering",description:"CAD/BOM reconciliation, manufacturing and hardware verification.",images:["/leica-cs2-cad.png"]}};
export default function Leica(){return <main id="main" className="wrap py-10"><Link href="/experience" className="inline-link">← All experience</Link><CaseStudy data={caseStudies[4]}/><Link href="/experience" className="inline-link mt-6 inline-block">← All experience</Link></main>}
