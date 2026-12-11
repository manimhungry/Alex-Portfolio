import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy from "../../case-study";
import { caseStudies } from "../../case-study-data";
export const metadata: Metadata={title:"Automated Dispensing System | Alex Pacheco Santiago",description:"Robotic dispensing, fixture design, machine vision and calibration.",openGraph:{title:"Automated Dispensing System",description:"Keyed fixtures, pressure calibration and machine vision.",images:["/setup.jpg"]}};
export default function Nordson(){return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><CaseStudy data={caseStudies[0]}/><Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
