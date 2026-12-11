import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
export const metadata:Metadata={title:"Thomson Life Sciences | Alex Pacheco Santiago",description:"Closure redesign, leak validation, manufacturing process optimization and engineering cost modeling.",openGraph:{title:"Thomson Life Sciences — Engineering Case Study",description:"Mechanical design, manufacturing and engineering cost modeling.",images:["/thomson/engineering-overview.svg"]}};
const metrics=[["Up to $216K","Modeled annual savings"],["100/100","Valid cavity pairings passed"],["110%","Projected release capacity increase"],["56","Products cost modeled"]];
const tracks=[
  {
    "id": "closure",
    "title": "Closure redesign and validation",
    "lead": "Evaluated gasket elimination across seven flask sizes.",
    "file": "closure-validation.svg",
    "alt": "Inverted flask leak test and 100 of 100 valid cavity pairings passed; savings modeled up to $216,000 annually.",
    "outcome": "100 valid pairings passed the 10-minute inverted test without gaskets."
  },
  {
    "id": "manufacturing",
    "title": "Manufacturing process optimization",
    "lead": "Identified batch inspection as the release bottleneck; secured inline pilot approval.",
    "file": "inspection-capacity.svg",
    "alt": "Batch inspection at 800 vials per hour versus proposed inline inspection at 1,680 vials per hour with four operators.",
    "outcome": "Separately rebalanced selected flask lines from 3 to 2 operators at unchanged throughput."
  },
  {
    "id": "costing",
    "title": "Engineering cost modeling",
    "lead": "Built an Excel quote model linking product BOMs, cycle times, crew sizes and cost rates.",
    "file": "cost-model-flow.svg",
    "alt": "BOM and operations data flow into case-level cost inputs and quotes for 56 products across four families.",
    "outcome": "Product-specific cost estimates across 56 products and four families."
  }
];
export default function Thomson(){return <main id="main" className="wrap py-10"><Link href="/experience" className="inline-link">← All experience</Link><header className="mt-7 grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]"><div><p className="eyebrow">Industry · Oceanside, CA · Jul 2026–Present</p><h1 className="display mt-3">Thomson Life Sciences</h1><p className="lead mt-4">Mechanical Engineering Intern — closure redesign, process optimization and engineering cost models.</p><p className="mt-2 text-xs text-slate-500">Formerly Thomson Instrument Company.</p><div className="mt-5 flex flex-wrap gap-2">{["Mechanical design","Validation","Manufacturing","Cost modeling"].map(t=><span key={t} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">{t}</span>)}</div></div><figure className="panel overflow-hidden"><a href="/thomson/engineering-overview.svg" target="_blank" rel="noopener noreferrer" className="relative block aspect-[1.45] bg-slate-100"><Image src="/thomson/engineering-overview.svg" alt="Conceptual diagram of three Thomson engineering workstreams" fill unoptimized priority sizes="(max-width:1024px) 90vw,550px" className="object-contain p-2"/></a><figcaption className="flex flex-wrap justify-between gap-2 p-4 text-sm text-slate-600"><span>Portfolio-created conceptual overview</span><a className="inline-link" href="/thomson/engineering-overview.svg" target="_blank" rel="noopener noreferrer">Full size ↗</a></figcaption></figure></header><section aria-label="Engineering outcomes" className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">{metrics.map(([v,l])=><div key={l} className="panel min-w-0 p-5"><p className="metric-value break-words">{v}</p><p className="metric-label">{l}</p></div>)}</section><section className="mt-10"><h2 className="section-title mb-5">Engineering workstreams</h2><div className="grid gap-5">{tracks.map(t=><article key={t.id} id={t.id} className="panel overflow-hidden grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] items-center scroll-mt-28"><figure className="min-w-0 border-b border-slate-200 lg:border-b-0 lg:border-r"><a href={"/thomson/"+t.file} target="_blank" rel="noopener noreferrer" aria-label={"Open "+t.title+" illustration at full size"} className="relative block aspect-[16/9] bg-slate-50"><Image src={"/thomson/"+t.file} alt={t.alt} fill unoptimized sizes="(max-width:1024px) 90vw,690px" className="object-contain"/></a><figcaption className="px-4 py-3 flex justify-end"><a href={"/thomson/"+t.file} target="_blank" rel="noopener noreferrer" className="inline-link">Full size ↗</a></figcaption></figure><div className="p-5 md:p-6"><h3 className="text-xl font-extrabold">{t.title}</h3><p className="mt-3 text-sm leading-6 text-slate-700">{t.lead}</p><p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">{t.outcome}</p></div></article>)}</div></section><section className="panel mt-8 p-6"><h2 className="font-extrabold text-lg">Project status</h2><p className="mt-2 text-sm leading-6 text-slate-700">Leak testing and selected line rebalancing were demonstrated. Inline capacity and annual savings are projections; inline pilot approved. All diagrams are portfolio-created conceptual illustrations, not company drawings.</p></section><Link href="/projects" className="inline-link mt-6 inline-block">← All projects</Link></main>}
