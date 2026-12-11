import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../../case-study";
import { caseStudies } from "../../../case-study-data";
export const metadata:Metadata={title:"V-Tail Onboarding Aircraft | Alex Pacheco Santiago",description:"Mechanical layout, fabrication and shakedown flight testing.",openGraph:{title:"V-Tail Onboarding Aircraft",description:"Mechanical layout, fabrication and shakedown flight testing.",images:["/CAD.png"]}};
export default function Project(){return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><CaseStudy data={caseStudies[2]}/><Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
