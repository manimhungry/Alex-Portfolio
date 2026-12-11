import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "../../project-card";
import { projects } from "../../project-data";
export const metadata:Metadata={title:"Robotics & Aerospace | Alex Pacheco Santiago",description:"Mechanical integration, aircraft design and retrieval mechanisms."};
export default function Robotics(){const items=projects.filter(p=>p.href.startsWith("/projects/robotics/"));return <main id="main" className="wrap py-10"><Link href="/projects" className="inline-link">← All projects</Link><header className="mt-7 mb-8"><p className="eyebrow">Robotics & aerospace</p><h1 className="display mt-3">Mechanical systems</h1><p className="lead mt-4">Three projects in mechanical integration, fabrication and testing.</p></header><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(p=><ProjectCard key={p.id} project={p}/>)}</div></main>}
