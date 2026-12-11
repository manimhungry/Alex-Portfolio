import type { Metadata } from "next";
export const metadata: Metadata = { title: "Engineering Projects | Alex Pacheco Santiago" };
import ProjectCard from "../project-card";
import { projects } from "../project-data";
export default function Projects(){return <main id="main" className="wrap py-12"><header className="mb-8"><p className="eyebrow">Design · Build · Test</p><h1 className="display mt-3">Engineering projects</h1><p className="lead mt-4 max-w-2xl">Real hardware, engineering decisions and measurable outcomes.</p></header><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project=><ProjectCard key={project.id} project={project}/>)}</div></main>}
