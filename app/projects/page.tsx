import type { Metadata } from "next";
export const metadata: Metadata = { title: "Engineering Projects | Alex Pacheco Santiago" };
import Link from "next/link";
import ProjectCard from "../project-card";
import { projects } from "../project-data";
export default function Projects(){return <main id="main" className="wrap py-12"><header className="mb-8"><p className="eyebrow">Design · Build · Test</p><h1 className="display mt-3">Engineering projects</h1><p className="lead mt-4 max-w-2xl">Real hardware, engineering decisions and measurable outcomes.</p></header><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project=><ProjectCard key={project.id} project={project}/>)}</div><div className="panel mt-8 flex flex-wrap items-center justify-between gap-4 p-6"><div><h2 className="text-lg font-bold">Industry experience</h2><p className="mt-1 text-sm text-slate-600">Hardware redesign, manufacturing and engineering cost modeling at Thomson Instrument Company.</p></div><Link href="/experience/thomson" className="button">View case study →</Link></div></main>}
