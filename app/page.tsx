import Image from "next/image";
import Link from "next/link";

const projects = [
  { title: "Ex Vivo Muscle Testing Fixture", context: "UC San Diego · Individual design", description: "Precision mechanical fixture, split clamps, statics, prototype iteration and manufacturing drawings.", image: "/ex-vivo/assembly.jpg", alt: "Final fixture assembly CAD with the lab's separate bath", href: "/projects/ex-vivo", tag: "Mechanical design" },
  { title: "Automated Dispensing", context: "Wang Lab · Research", description: "Robotic fixture design, machine vision and calibration. 25× the manual dispensing rate.", image: "/setup.jpg", alt: "Nordson robotic dispensing setup", href: "/projects/nordson", tag: "Automation" },
  { title: "Direct Drive Turret", context: "Triton Robotics", description: "Motor, bearing and slip-ring integration. Service time reduced from 15 to 9 minutes.", image: "/direct-drive-assembly.png", alt: "Direct drive turret CAD", href: "/projects#direct-drive-turret", tag: "Robotics" },
  { title: "Scanner Hardware Engineering", context: "Leica Biosystems", description: "CAD and BOM reconciliation, verification and validation, manufacturing support.", image: "/leica-cs2-cad.png", alt: "CS2 scanner CAD", href: "/experience#cs2-cad-recovery", tag: "Hardware V&V" },
];

const nav = [{label:"Projects",href:"/projects"},{label:"Experience",href:"/experience"},{label:"About",href:"/about"}];

export default function Home() {
  return (
    <main id="main" className="min-h-screen bg-[#0b1020] text-white">
      <header className="border-b border-white/10 bg-[#0b1020]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
          <Link href="/" className="text-sm font-bold tracking-wide">ALEX PACHECO SANTIAGO</Link>
          <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
            {nav.map(item=><Link key={item.href} href={item.href} className="hover:text-sky-200">{item.label}</Link>)}
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-sky-300/40 px-4 py-2 text-sky-200 hover:bg-sky-300/10">Résumé</a>
          </nav>
        </div>
      </header>
      <section className="relative overflow-hidden border-b border-white/10">
        <Image src="/Geisel.JPEG" alt="" fill priority sizes="100vw" className="object-cover opacity-15"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1020] via-[#0b1020]/90 to-[#0b1020]/65"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:px-10 md:py-20 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">Mechanical engineer · UC San Diego</p>
            <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">Hey, I&apos;m Alex!</h1>
            <p className="mt-5 text-2xl font-semibold leading-snug text-slate-100 md:text-3xl">I design, build and test hardware.</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">I enjoy working through the math, building prototypes, figuring out why something failed, and making it better. My experience spans product development, robotics, manufacturing and experimental testing.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/projects" className="rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-200">Explore my work</Link>
              <a href="https://www.linkedin.com/in/alex-pacheco-santiago-4b5021295/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:border-sky-300">LinkedIn</a>
            </div>
          </div>
          <Link href="/projects/ex-vivo" className="group overflow-hidden rounded-3xl border border-white/15 bg-[#151e30] shadow-2xl shadow-black/40 hover:border-sky-300/60">
            <div className="relative aspect-[1.45] bg-slate-200"><Image src="/ex-vivo/assembly.jpg" alt="CAD of my ex vivo muscle testing fixture" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain"/></div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-200">Latest project · Fall 2026</p>
              <h2 className="mt-2 text-xl font-semibold">Ex Vivo Muscle Testing Fixture</h2>
              <p className="mt-2 text-sm text-slate-300">From mechanical requirements to prototype and manufacturing handoff.</p>
              <span className="mt-3 inline-block text-sm font-semibold text-sky-200">Read the case study →</span>
            </div>
          </Link>
        </div>
      </section>
      <section aria-label="Engineering impact" className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 py-7 md:grid-cols-4 md:px-10">
        {[["25×","Manual dispensing rate"],["95%","Scanner BOM agreement"],["40%","Turret service time reduction"],["56","Products in costing model"]].map(([value,label])=><div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><p className="text-3xl font-bold tracking-tight text-sky-200">{value}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>)}
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-7 md:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs uppercase tracking-widest text-sky-200">Selected engineering work</p><h2 className="mt-2 text-3xl font-bold">From concept to hardware</h2></div><Link href="/projects" className="text-sm font-semibold text-sky-200">All projects →</Link></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map(project=><Link href={project.href} key={project.href} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition hover:-translate-y-1 hover:border-sky-300/50"><div className="relative aspect-[4/3] bg-slate-200"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-contain"/></div><div className="p-5"><p className="text-[11px] font-semibold uppercase tracking-wide text-sky-200">{project.tag}</p><h3 className="mt-2 text-lg font-semibold">{project.title}</h3><p className="mt-1 text-xs text-slate-400">{project.context}</p><p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p></div></Link>)}
        </div>
        <Link href="/experience#thomson" className="mt-6 block rounded-2xl border border-white/10 bg-white/[0.035] p-6 hover:border-sky-300/50"><p className="text-xs uppercase tracking-widest text-sky-200">Current industry work</p><h3 className="mt-2 text-xl font-semibold">Thomson Life Sciences</h3><p className="mt-2 text-sm leading-6 text-slate-300">Mechanical closure development, manufacturing optimization and engineering cost models.</p><p className="mt-3 text-sm font-semibold text-sky-200">Explore experience →</p></Link>
      </section>
      <footer className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-slate-300 md:px-10"><span>Alex Pacheco Santiago · San Diego, CA</span><a href="mailto:apsfin1@gmail.com" className="hover:text-sky-200">Get in touch</a></div></footer>
    </main>
  );
}
