import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ex Vivo Muscle Testing Fixture | Alex Pacheco Santiago",
  description: "Precision mechanical design, prototyping, statics and manufacturing documentation at UC San Diego.",
};

const metrics = [["0.5 N","Target tensile load"],["22 mm","Target specimen axis"],["0.30 mm","Replaceable wire"],["6","Custom parts"]];
const gallery = [
  {title:"Final CAD",image:"/ex-vivo/assembly.jpg",alt:"Final fixture assembly with separately designed bath",caption:"Micrometer actuation, four split clamps and press-fit locating dowels."},
  {title:"Design iteration",image:"/ex-vivo/iterations.jpg",alt:"Original and revised attachment arm and support designs",caption:"Simplified geometry for machining access and fewer interfaces."},
  {title:"Statics and failure analysis",image:"/ex-vivo/statics.jpg",alt:"Free-body diagram and revised mounting block",caption:"Resized baseplate and M3 hold-down screw addressed support rocking."},
  {title:"Manufacturing drawings",image:"/ex-vivo/drawing.jpg",alt:"Dimensioned fixture component drawing",caption:"Six drawings, STEP files, BOM and assembly instructions."},
];
export default function ExVivoPage(){
  return <main id="main" className="min-h-screen bg-gradient-to-b from-[#0b1020] via-[#172033] to-[#080b12] text-white">
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">
      <nav aria-label="Project navigation" className="flex flex-wrap gap-5 text-sm text-sky-200"><Link href="/">← Home</Link><Link href="/projects">All projects</Link><Link href="/experience">Experience</Link></nav>
      <header className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">UC San Diego · MAE 191 · Fall 2026</p><h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">Ex Vivo Muscle Testing Fixture</h1><p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">Designed and built a micrometer-driven fixture for isolated muscle tension testing.</p><p className="mt-5 text-sm font-medium text-sky-200">Mechanical design · Statics · DFM · Prototyping</p></div>
        <figure><div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-[#111827]"><Image src="/ex-vivo/prototype-final.jpg" alt="Hybrid fixture prototype on an aluminum baseplate with wire EDM attachment arm trial in foreground" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain"/></div><figcaption className="mt-3 text-sm text-slate-300">Assembled hybrid prototype and wire EDM attachment arm trial.</figcaption></figure>
      </header>
      <section aria-label="Design specifications" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{metrics.map(([value,label])=><div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-3xl font-bold text-sky-200">{value}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>)}</section>
      <section className="mt-10 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-2"><div><h2 className="text-xl font-bold">Engineering work</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-200"><li>Designed six custom parts and four screw-actuated split clamps.</li><li>Built a hybrid prototype with CNC-machined aluminum, printed parts and heat-set inserts.</li><li>Supported wire EDM trials and revised geometry for fabrication.</li></ul></div><div><h2 className="text-xl font-bold">Results</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-200"><li>No visible rocking after support redesign during handling checks.</li><li>Completed CAD, six drawings and manufacturing handoff.</li><li>Final metal fabrication and quantitative force testing remain.</li></ul></div></section>
      <section className="mt-12"><h2 className="mb-6 text-3xl font-bold">Engineering gallery</h2><div className="grid gap-6 md:grid-cols-2">{gallery.map(item=><figure key={item.image} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]"><div className="relative aspect-[4/3] bg-white"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain"/></div><figcaption className="p-5"><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{item.caption}</p></figcaption></figure>)}</div></section>
      <p className="mt-8 text-xs leading-6 text-slate-400">Individual fixture design and prototyping. Lab bath and sensor integration were separate contributions. Prototype used a mock sensor; force measurement is pending.</p><Link href="/projects" className="mt-5 inline-block text-sm font-semibold text-sky-200">← Explore more projects</Link>
    </div>
  </main>
}
