import type { Metadata } from "next";
export const metadata: Metadata = { title: "Leica Biosystems Hardware Engineering | Alex Pacheco Santiago" };
import Image from "next/image";
import Link from "next/link";

type Metric = {
  label: string;
  value: string;
};

type StoryBlock = {
  id: string;
  eyebrow: string;
  title: string;
  stat: string;
  bullets: string[];
  image?: {
    src: string;
    alt: string;
    contain?: boolean;
    callouts: string[];
  };
};

type WorkTrack = {
  label: string;
  stat: string;
  text: string;
  icon: "tool" | "checklist" | "drawing" | "inspect";
};

const metrics: Metric[] = [
  { label: "CS2 BOM match", value: "15/60 → 57/60" },
  { label: "CS2 CAD issues fixed", value: "~100" },
  { label: "Hardware builds / teardowns", value: "15+" },
];

const roleMeta: Metric[] = [
  { label: "Company", value: "Leica Biosystems (Danaher)" },
  { label: "Role", value: "Hardware Engineering Intern" },
  { label: "Scope", value: "Design, manufacturing, V&V" },
];

const storyBlocks: StoryBlock[] = [
  {
    id: "cs2-cad-recovery",
    eyebrow: "01 / CS2 CAD Recovery",
    title: "Scanner CAD had drifted.",
    stat: "~100 CAD fixes",
    bullets: [
      "Resolved broken mates",
      "Rebuilt assembly structure",
      "Cleaned legacy scanner CAD",
    ],
    image: {
      src: "/leica-cad-errors.png",
      alt: "SOLIDWORKS mate and reference errors",
      contain: true,
      callouts: ["CS2 scanner", "Broken mates", "~100 fixes"],
    },
  },
  {
    id: "cs2-bom-recovery",
    eyebrow: "02 / CS2 BOM Recovery",
    title: "The BOM did not match hardware.",
    stat: "15/60 → 57/60",
    bullets: [
      "Added current CS2 hardware",
      "Removed obsolete components",
      "Moved CAD/BOM closer to production hardware",
    ],
    image: {
      src: "/leica-cs2-cad.png",
      alt: "Recovered CS2 scanner CAD assembly",
      contain: true,
      callouts: ["CS2 baseline", "BOM recovery", "57/60 match"],
    },
  },
  {
    id: "cs2-hardware-checks",
    eyebrow: "03 / CS2 Hardware Checks",
    title: "CAD had to match the scanner.",
    stat: "CAD ↔ hardware",
    bullets: [
      "Compared CAD to as-built hardware",
      "Checked fit, clearance, and revisions",
      "Flagged issues for engineering review",
    ],
    image: {
      src: "/leica-front-comparison.png",
      alt: "Scanner hardware comparison",
      callouts: ["As-built check", "Physical hardware", "Revision checks"],
    },
  },
  {
    id: "drawing-support",
    eyebrow: "04 / Drawing Support",
    title: "Drawings supported manufacturing.",
    stat: "Production use",
    bullets: [
      "Created and updated drawings",
      "Applied GD&T under engineering review",
      "Autocollimator drawings later used for manufacturing",
    ],
  },
];

const workTracks: WorkTrack[] = [
  {
    label: "Manufacturing support",
    stat: "15+ builds / teardowns",
    text: "Built and checked GT 450 hardware from controlled procedures.",
    icon: "tool",
  },
  {
    label: "Verification + testing",
    stat: "5 V&V procedures",
    text: "Verified behavior, XY travel, and screen-wipe durability.",
    icon: "checklist",
  },
  {
    label: "Design + drawing support",
    stat: "Drawings + fixtures",
    text: "Updated drawings, BOM balloons, fixtures, and printed supports.",
    icon: "drawing",
  },
  {
    label: "Quality + traceability",
    stat: "~100 parts inspected",
    text: "Inspected parts, checked inventory, and supported traceability records.",
    icon: "inspect",
  },
];

function MetricCard({ label, value }: Metric) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60">
      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700">
        {label}
      </div>

      <div className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

function MetaStrip({ items }: { items: Metric[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
        >
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700">
            {item.label}
          </div>
          <div className="mt-2 text-sm leading-6 text-slate-700">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

function ImageStoryCard({ block }: { block: StoryBlock }) {
  if (!block.image) return null;

  return (
    <div className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/60">
      <div className="relative h-[360px] bg-slate-100">
        <Image
          src={block.image.src}
          alt={block.image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={`transition duration-500 group-hover:scale-[1.025] ${
            block.image.contain ? "object-contain p-5" : "object-cover"
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

        <div className="absolute bottom-5 left-5 right-5">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-100">
            {block.eyebrow}
          </div>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {block.stat}
          </h3>
        </div>
      </div>
    </div>
  );
}

function StorySection({
  block,
  reverse = false,
}: {
  block: StoryBlock;
  reverse?: boolean;
}) {
  return (
    <section id={block.id} className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className={reverse ? "lg:order-2" : ""}>
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm shadow-slate-200/60">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-800">
              {block.eyebrow}
            </div>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              {block.title}
            </h2>

            <div className="mt-6 grid gap-3">
              {block.bullets.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {block.image && (
          <div className={reverse ? "lg:order-1" : ""}>
            <ImageStoryCard block={block} />
          </div>
        )}
      </div>
    </section>
  );
}

function WorkIcon({ icon }: { icon: WorkTrack["icon"] }) {
  const common = {
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (icon === "tool") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="m14.5 5.5 4 4" />
        <path d="m13 7 2.5-2.5a3 3 0 0 1 3.9-.25l.35.25-4.25 4.25" />
        <path d="M14 10 6.5 17.5a2.1 2.1 0 0 1-3-3L11 7" />
      </svg>
    );
  }

  if (icon === "checklist") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M8 6h11" />
        <path d="M8 12h11" />
        <path d="M8 18h11" />
        <path d="m3.5 6 1 1 2-2" />
        <path d="m3.5 12 1 1 2-2" />
        <path d="m3.5 18 1 1 2-2" />
      </svg>
    );
  }

  if (icon === "drawing") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M15 3v4h4" />
        <path d="M9 15h6" />
        <path d="M9 11h3" />
        <path d="m9 19 6-6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
      <path d="M8.5 10.5h4" />
      <path d="M10.5 8.5v4" />
    </svg>
  );
}

function WorkTrackCard({ track }: { track: WorkTrack }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-800">
        <WorkIcon icon={track.icon} />
      </div>
      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-800">
        {track.label}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        {track.stat}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-700">{track.text}</p>
    </div>
  );
}

function WorkTracksSection() {
  return (
    <section id="work-tracks" className="mt-24 scroll-mt-28">
      <div className="mb-6">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-800">
          Additional Leica Work
        </div>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          Production hardware support
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {workTracks.map((track) => (
          <WorkTrackCard key={track.label} track={track} />
        ))}
      </div>
    </section>
  );
}

function TeamEnvironmentSection() {
  return (
    <section id="team-environment" className="mt-24 scroll-mt-28">
      <div className="grid gap-8 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60 md:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="overflow-hidden rounded-[1.35rem] border border-slate-200 bg-slate-100">
          <div className="relative aspect-[4/3]">
            <Image
              src="/Team Image.jpg"
              alt="Leica Biosystems hardware engineering team group photo"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-800">
            Team + Engineering Environment
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Design, manufacturing, and V&V with the Leica team.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-700">
            I contributed across design, manufacturing, and V&V while updating
            the CS2 CAD design.
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-700">
            I am grateful to the mentors and team who helped me learn, build,
            and contribute to production hardware.
          </p>
        </div>
      </div>
    </section>
  );
}

function SideMenu() {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-28 rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
        <Link
          href="/experience"
          className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-white hover:text-slate-900"
        >
          ← All experience
        </Link>

        <div className="mt-4 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-blue-800">
          Experience
        </div>
        

        <nav className="mt-4 space-y-1 text-sm">
          <a
            href="#metrics"
            className="block rounded-xl px-3 py-2 text-slate-700 transition hover:bg-white hover:text-slate-900"
          >
            Metrics
          </a>

          {storyBlocks.map((block) => (
            <a
              key={block.id}
              href={`#${block.id}`}
              className="block rounded-xl px-3 py-2 text-slate-700 transition hover:bg-white hover:text-slate-900"
            >
              {block.eyebrow.split("/")[1].trim()}
            </a>
          ))}

          <a
            href="#team-environment"
            className="block rounded-xl px-3 py-2 text-slate-700 transition hover:bg-white hover:text-slate-900"
          >
            Team
          </a>

          <a
            href="#work-tracks"
            className="block rounded-xl px-3 py-2 text-slate-700 transition hover:bg-white hover:text-slate-900"
          >
            Additional Work
          </a>

          <Link
            href="/projects"
            className="mt-4 block rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-slate-900"
          >
            Projects
          </Link>
        </nav>
      </div>
    </aside>
  );
}


export default function ExperiencePage() {
  return (
    <main id="main" className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 md:px-10 md:py-14">
      <div className="mx-auto grid max-w-[1520px] gap-8 xl:grid-cols-[240px_minmax(0,1fr)]">
        <SideMenu />

        <div className="min-w-0">
          <header className="mb-14 border-t border-slate-200 pt-12">
            <h1 className="max-w-5xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Leica Biosystems <span className="text-slate-700">(Danaher)</span>
            </h1>

            <p className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight text-blue-800 md:text-3xl">
              Hardware Engineering Intern
            </p>

            <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-700">
              Hardware engineering work across CS2 CAD/BOM recovery, drawings,
              manufacturing support, verification, inspection, and traceability.
            </p>

            <div className="mt-6 max-w-4xl">
              <MetaStrip items={roleMeta} />
            </div>

            <div className="mt-6 max-w-4xl rounded-2xl border border-blue-200 bg-blue-50 px-5 py-4 text-base leading-7 text-blue-800">
              Hardest problem: production hardware work had to stay traceable,
              so CAD cleanup, BOM recovery, drawings, and physical checks all
              had to agree.
            </div>
          </header>

          <section id="metrics" className="mb-14 scroll-mt-28">
            <div className="grid gap-3 md:grid-cols-3">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </div>
          </section>

          <div className="grid gap-20">
            {storyBlocks.map((block, index) => (
              <StorySection
                key={block.id}
                block={block}
                reverse={index % 2 === 1}
              />
            ))}
          </div>

          <TeamEnvironmentSection />
          <WorkTracksSection />
        </div>
      </div>
    </main>
  );
}
