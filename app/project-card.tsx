import Image from "next/image";
import Link from "next/link";
import { projects } from "./project-data";
export default function ProjectCard({project}:{project:(typeof projects)[number]}) {
  return <Link id={project.id} href={project.href} className="project-card"><div className="relative aspect-[1.6] border-b border-slate-200 bg-slate-100"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 350px" className="object-contain p-2" unoptimized={project.image.endsWith(".webp")||project.image.endsWith(".svg")}/></div><div className="flex flex-1 flex-col p-5"><p className="eyebrow">{project.category}</p><h2 className="mt-2 text-xl font-extrabold leading-snug">{project.title}</h2><p className="mt-1 text-xs font-medium text-slate-500">{project.context}</p><p className="mt-3 text-sm leading-6 text-slate-700">{project.description}</p><p className="mt-4 font-bold text-sm text-blue-800">{project.result}</p><span className="inline-link mt-auto pt-4">View project →</span></div></Link>;
}
