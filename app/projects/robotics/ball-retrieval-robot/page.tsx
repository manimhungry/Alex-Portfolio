import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../../case-study";
import { caseStudies } from "../../../case-study-data";
export const metadata:Metadata={title:"Timed Ball Retrieval Robot | Alex Pacheco Santiago",description:"Drivetrain, lift mechanisms and timed retrieval testing.",openGraph:{title:"Timed Ball Retrieval Robot",description:"Drivetrain, lift mechanisms and timed retrieval testing.",images:["/CADR.png"]}};
export default function Project(){return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><CaseStudy data={caseStudies[3]}/><Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
