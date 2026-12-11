import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata:Metadata={
  title:"Ex Vivo Muscle Testing Fixture | Alex Pacheco Santiago",
  description:"Individual mechanical design, statics-driven redesign, fabrication trials and a complete manufacturing handoff.",
  openGraph:{title:"Ex Vivo Muscle Testing Fixture",description:"Precision mechanics, prototype and manufacturing handoff.",images:["/ex-vivo/assembly-native.webp"]}
};

type Evidence={title:string;file:string;alt:string;caption:string;source?:string};
const hero:Evidence={title:"Final system layout",file:"assembly-native.webp",alt:"Final fixture CAD with separately designed bath",caption:"Six custom fixture components; bath and sensor integration by Toria."};
const prototype:Evidence[]=[
  {title:"Hybrid prototype",file:"prototype-final.jpg",alt:"Assembled fixture with aluminum baseplate, printed supports and wire EDM trial arm",caption:"Aluminum baseplate, PLA parts, heat-set inserts and a mock sensor."},
  {title:"Assembly and disassembly",file:"prototype-assembly-report.jpg",alt:"Report Figure 3 showing the assembled and disassembled hybrid prototype",caption:"Manual motion and physical fit checks completed.",source:"Design report · Fig. 3"}
];
const design:Evidence[]=[
  {title:"Precision mechanism",file:"orthographic-native.webp",alt:"Final orthographic side and top views of the fixture",caption:"A nonrotating micrometer spindle drives the moving arm; the fixed sensor completes the axial load path."},
  {title:"Design evolution",file:"iterations-native.webp",alt:"Earlier attachment arm and captured slider concepts compared with the final arm and two-piece support",caption:"Removed the captured slider, rear cap and extra arm joint to simplify fabrication and assembly."}
];
const stability:Evidence[]=[
  {title:"Observed rocking",file:"rocking-failure-report.png",alt:"Original prototype tilting and annotated downward hand load",caption:"A downward hand load on the overhanging micrometer revealed an overturning moment.",source:"Design report · Fig. 5"},
  {title:"Statics-driven redesign",file:"statics-native.webp",alt:"Force diagram showing the M3 screw, reaction force and dowel restraint",caption:"An M3 hold-down screw, resized baseplate and locating dowels resist uplift and rotation. No visible rocking after redesign."},
  {title:"Revised support pocket",file:"support-pocket-report.png",alt:"Revised baseplate pocket and M3 tapped mounting hole",caption:"A direct mounting point anchors the fixed support to the baseplate.",source:"Design report · Fig. 6"}
];
const fabrication:Evidence[]=[
  {title:"CNC baseplate trials",file:"cnc-baseplate-trial.jpg",alt:"Actual aluminum baseplate machining trial from the final report",caption:"Machining trials revealed a CAM drilling-depth issue; the depth was corrected.",source:"Design report · Fig. 7"},
  {title:"Wire EDM attachment-arm trial",file:"wire-edm-trial.jpg",alt:"Face and oblique views of the wire EDM trial part",caption:"Supplied the STEP file for the trial. The profile was cut, but the specified 0.30 mm slit was not achieved.",source:"Design report · Fig. 8"}
];
const drawing:Evidence={title:"Dimensioned manufacturing drawing",file:"drawing-native.webp",alt:"Dimensioned attachment arm manufacturing drawing",caption:"Original attachment-arm drawing from the submitted design package; functional wire-bore tolerance remains open for supplier review."};
const specs=[["0.5 N","Target tension"],["22 mm","Target specimen axis"],["10 mm","Usable fixture travel"],["6","Custom components"]];

function Figure({item,hero=false}:{item:Evidence;hero?:boolean}){
  const src="/ex-vivo/"+item.file;
  return <figure className="panel overflow-hidden min-w-0">
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={"Open "+item.title+" at full size"} className={`relative block border-b border-slate-200 bg-white ${hero?"aspect-[1.45]":"aspect-[1.6]"}`}>
      <Image src={src} alt={item.alt} fill priority={hero} unoptimized={item.file.endsWith(".webp")} sizes="(max-width:768px) 90vw, 550px" className="object-contain p-2"/>
    </a>
    <figcaption className="p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"><p className="text-lg font-extrabold">{item.title}</p><a href={src} target="_blank" rel="noopener noreferrer" className="inline-link">Full size ↗</a></div>
      <p className="mt-1 text-sm leading-6 text-slate-700">{item.caption}</p>
      {item.source&&<p className="mt-2 text-xs text-slate-500">{item.source}</p>}
    </figcaption>
  </figure>
}

export default function ExVivo(){
 return <main id="main" className="wrap py-10">
  <Link href="/projects" className="inline-link">← All projects</Link>
  <header className="mt-7 grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
    <div><p className="eyebrow">UC San Diego · MAE 191 · Fall 2026</p><h1 className="display mt-3">Ex Vivo Muscle Testing Fixture</h1><p className="lead mt-4">Independently designed and prototyped a precision fixture to control isolated muscle length and transfer tension to a fixed force sensor.</p><p className="mt-3 text-sm leading-6 text-slate-600">Individual project · Institute of Engineering in Medicine · Sponsor: Dr. Swithin S. Razu</p>
      <div className="mt-5 flex flex-wrap gap-2">{["Mechanical design","Statics","DFM","Prototyping"].map(t=><span key={t} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">{t}</span>)}</div>
    </div><Figure item={hero} hero/>
  </header>
  <section aria-label="Design specifications" className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">{specs.map(([v,l])=><div key={l} className="panel min-w-0 p-5"><p className="metric-value">{v}</p><p className="metric-label">{l}</p></div>)}</section>
  <section className="mt-10"><div className="mb-5"><p className="eyebrow">01 / Build</p><h2 className="section-title mt-2">From CAD to hardware</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">Designed six custom parts, four removable split clamps and a two-piece support located by press-fit dowels.</p></div><div className="grid gap-5 md:grid-cols-2">{prototype.map(item=><Figure key={item.file} item={item}/>)}</div></section>
  <section className="mt-10"><div className="mb-5"><p className="eyebrow">02 / Design</p><h2 className="section-title mt-2">Mechanism and design evolution</h2></div><div className="grid gap-5 md:grid-cols-2">{design.map(item=><Figure key={item.file} item={item}/>)}</div>
    <div className="panel mt-4 grid gap-5 p-5 md:grid-cols-2"><div><h3 className="font-extrabold">Controlled displacement</h3><p className="mt-1 text-sm leading-6 text-slate-700">Mitutoyo 153-101 · 15 mm specified stroke · 0.5 mm/rev · 10 mm usable fixture travel.</p></div><div><h3 className="font-extrabold">Four split-clamp interfaces</h3><p className="mt-1 text-sm leading-6 text-slate-700">Stem, spindle and two Ø0.30 mm wires. M2 screws close the slits without adhesives or direct-contact set screws.</p></div></div>
  </section>
  <section className="mt-10"><div className="mb-5"><p className="eyebrow">03 / Analyze and iterate</p><h2 className="section-title mt-2">Failure, statics and redesign</h2></div><div className="grid gap-5 md:grid-cols-2">{stability.map(item=><Figure key={item.file} item={item}/>)}<article className="panel p-5 md:p-6 flex flex-col justify-center"><p className="eyebrow">Axial wire stress</p><h3 className="mt-2 text-xl font-extrabold">Wire stress and clamp retention</h3><div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 p-3 font-mono text-sm leading-6">σ = F/A = 0.5 / [π(0.30)²/4]</div><div className="mt-4"><p className="metric-value">7.1 MPa</p><p className="metric-label">Nominal axial stress at 0.5 N</p></div><p className="mt-4 text-xs leading-5 text-slate-600">σ = nominal axial stress; F = applied tension (N); A = wire cross-sectional area (mm²). Pure tension only; bending and clamp retention remain unverified.</p></article></div></section>
  <section className="panel mt-5 p-5 md:p-6"><h3 className="text-lg font-extrabold">Support moment balance</h3><div className="mt-3 grid items-center gap-5 md:grid-cols-2"><svg viewBox="0 0 400 200" role="img" aria-label="Idealized overhung load F, hold-down force T and support reaction R with lever arms a and b" className="w-full max-w-xs mx-auto"><rect x="22" y="92" width="345" height="15" rx="3" fill="#a7b9cd"/><path d="M166 107L150 129H182Z" fill="#526477"/><path d="M55 36V86M49 77L55 87L61 77M320 36V86M314 77L320 87L326 77M166 165V110M160 120L166 110L172 120" fill="none" stroke="#1553a5" strokeWidth="2.5"/><g fill="#142236" fontSize="14" fontWeight="600"><text x="55" y="28" textAnchor="middle">F</text><text x="320" y="28" textAnchor="middle">T</text><text x="166" y="182" textAnchor="middle">R</text><text x="110" y="145" textAnchor="middle">a</text><text x="243" y="145" textAnchor="middle">b</text></g><path d="M55 130V138H166V130M166 130V138H320V130" fill="none" stroke="#64748b"/></svg><div><p className="font-mono text-sm leading-7">ΣM = Fa − Tb = 0<br/>T = Fa/b<br/>R = F + T</p><p className="mt-2 text-xs leading-5 text-slate-700"><strong>F</strong> = applied hand load · <strong>T</strong> = M3 hold-down force · <strong>R</strong> = upward support reaction<br/><strong>a</strong> = load-to-pivot distance · <strong>b</strong> = screw-to-pivot distance</p><p className="mt-2 text-xs leading-5 text-slate-600">Idealized static model; neglects weight, preload and other restraints. Loads and lever arms were not measured.</p></div></div></section>
  <section className="mt-10"><div className="mb-5"><p className="eyebrow">04 / Manufacture</p><h2 className="section-title mt-2">Fabrication trials and DFM</h2><p className="mt-2 text-sm leading-6 text-slate-700">Widened the printed wire slit from 0.20 to 0.50 mm; the metal design specifies 0.30 mm pending supplier review.</p></div><div className="grid gap-5 md:grid-cols-2">{fabrication.map(item=><Figure key={item.file} item={item}/>)}</div></section>
  <section className="mt-10"><div className="mb-5"><p className="eyebrow">05 / Handoff</p><h2 className="section-title mt-2">Manufacturing package</h2></div><div className="grid gap-5 md:grid-cols-2"><Figure item={drawing}/><article className="panel flex flex-col justify-center p-6"><h3 className="text-xl font-extrabold">Delivered to the sponsor</h3><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700"><li>Six custom components and six dimensioned drawings</li><li>SolidWorks and STEP files; editable Fusion 360 files</li><li>Bill of materials and assembly instructions</li></ul><div className="mt-5 border-t border-slate-200 pt-4"><h3 className="font-extrabold">Original drawing package</h3><div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">{[["baseplate","Baseplate"],["stem-holder","Stem holder"],["mounting-block","Mounting block"],["attachment-arm","Attachment arm"],["sensor-bracket","Sensor bracket"],["force-adapter","Force adapter"]].map(([file,label])=><a key={file} href={"/ex-vivo/drawings/"+file+".pdf"} target="_blank" rel="noopener noreferrer" className="inline-link text-sm">{label} · PDF ↗</a>)}</div><p className="mt-3 text-xs leading-5 text-slate-600">Submitted reference drawings, not revised or released production specifications.</p></div><div className="mt-5 border-t border-slate-200 pt-4"><h3 className="font-extrabold">Validation status</h3><p className="mt-2 text-sm leading-6 text-slate-700">Manual motion, fit checks and handoff complete. Final metal fabrication, wire retention, alignment, travel accuracy and quantitative force testing remain.</p></div></article></div></section>
  <section className="panel mt-5 p-5"><h3 className="text-lg font-extrabold">Functional fit review</h3><p className="mt-2 text-sm leading-6 text-slate-700">The Ø0.35 mm nominal bore and Ø0.30 mm nominal wire give 0.05 mm nominal diametral clearance. If the general ±0.10 mm tolerance applies to the bore, the clearance ranges from −0.05 to +0.15 mm before wire variation or clamp deformation. A dedicated bore tolerance must be established with the supplier based on measured wire diameter, achievable machining limits and required clamp closure; the original drawing is retained as submitted.</p></section><Link href="/projects" className="inline-link mt-8 inline-block">← All projects</Link>
 </main>
}
