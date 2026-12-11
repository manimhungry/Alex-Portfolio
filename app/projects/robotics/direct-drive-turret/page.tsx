import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../../case-study";
import { caseStudies } from "../../../case-study-data";
export const metadata:Metadata={title:"Direct-Drive Turret Redesign | Alex Pacheco Santiago",description:"Motor, bearing stack and slip-ring integration; serviceability improvements.",openGraph:{title:"Direct-Drive Turret Redesign",description:"Motor, bearing stack and slip-ring integration; serviceability improvements.",images:["/direct-drive-assembly.png"]}};
export default function Project(){return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><CaseStudy data={caseStudies[1]}/><Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
