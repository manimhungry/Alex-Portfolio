import type { Metadata } from "next";
export const metadata: Metadata = { title: "Robotics & Aerospace | Alex Pacheco Santiago" };
import Image from "next/image";
import Link from "next/link";

type Metric = {
  label: string;
  value: string;
};

type Media = {
  type?: "image" | "video";
  src: string;
  alt?: string;
  contain?: boolean;
};

type ProjectSnapshot = {
  label: string;
  text: string;
};

type ProjectCard = {
  id: string;
  eyebrow: string;
  title: string;
  role: string;
  context: string;
  team: string;
  tools: string;
  outcome: string;
  challenge: string;
  media: Media;
  snapshots: ProjectSnapshot[];
  evidence?: Media[];
  metrics: Metric[];
  tags: string[];
};

const projects: ProjectCard[] = [
  {
    id: "direct-drive-turret",
    eyebrow: "Triton Robotics",
    title: "Direct-Drive Turret Redesign",
    role: "Primary CAD Owner — mount, bearing stack, slip-ring integration",
    context: "Robotics subsystem redesign",
    team: "Triton Robotics",
    tools: "SOLIDWORKS, waterjet, FDM",
    outcome: "Removed the belt path and cut service time from 15 to 9 minutes.",
    challenge:
      "Hardest problem: packaging the motor, bearing stack, and slip-ring path without making service access worse.",
    media: {
      src: "/direct-drive-assembly.png",
      alt: "Direct-drive turret CAD assembly",
      contain: true,
    },
    snapshots: [
      {
        label: "Objective",
        text: "Replace the belt path with direct drive.",
      },
      {
        label: "My Role",
        text: "Owned mount geometry, bearing stack, and slip-ring clearance.",
      },
      {
        label: "Result",
        text: "1:1 drive and about 40% less service time.",
      },
    ],
    evidence: [
      {
        src: "/turret-overview.png",
        alt: "Original turret overview CAD",
        contain: true,
      },
      {
        src: "/integrated-robot.png",
        alt: "Turret integrated on robot platform",
      },
    ],
    metrics: [
      { label: "Drive", value: "2:1 → 1:1" },
      { label: "Service", value: "15 → 9 min" },
      { label: "Reduction", value: "~40%" },
    ],
    tags: ["SOLIDWORKS", "Waterjet", "3D Printing", "Serviceability"],
  },
  {
    id: "onboarding-aircraft",
    eyebrow: "Triton UAS",
    title: "V-Tail Onboarding Aircraft",
    role: "Lead Mechanical Engineer — CAD, packaging, fabrication, flight test",
    context: "Rapid onboarding aircraft",
    team: "Triton UAS",
    tools: "CAD, fabrication, flight test",
    outcome: "Led a rapid aircraft build through shakedown flight.",
    challenge:
      "Hardest problem: moving fast while still leaving enough margin for a controlled flight test.",
    media: {
      type: "video",
      src: "/Test.mp4",
      alt: "V-tail aircraft shakedown flight",
    },
    snapshots: [
      {
        label: "Objective",
        text: "Build a flyable aircraft quickly.",
      },
      {
        label: "My Role",
        text: "Led CAD layout, packaging, fabrication, and V-tail integration.",
      },
      {
        label: "Result",
        text: "Completed a shakedown flight; documented stability and integration issues.",
      },
    ],
    evidence: [
      {
        src: "/CAD.png",
        alt: "V-tail aircraft CAD layout",
        contain: true,
      },
      {
        src: "/Side.png",
        alt: "Fabricated V-tail aircraft side view",
      },
    ],
    metrics: [
      { label: "Build", value: "~1 week" },
      { label: "Flight", value: "~40 sec" },
      { label: "Role", value: "Lead" },
    ],
    tags: ["Aircraft Design", "CAD", "Rapid Build", "Flight Test"],
  },
  {
    id: "ball-retrieval-robot",
    eyebrow: "Class Competition",
    title: "Timed Ball Retrieval Robot",
    role: "Mechanical Engineer — drivetrain, lift, CAD, fabrication",
    context: "Timed design competition",
    team: "Student build team",
    tools: "Fusion 360, laser cutting, testing",
    outcome: "Built and tuned a timed retrieval robot for competition runs.",
    challenge:
      "Hardest problem: making the intake and lift repeatable under competition timing instead of only working once.",
    media: {
      type: "video",
      src: "/Action.mp4",
      alt: "Ball retrieval robot test run",
    },
    snapshots: [
      {
        label: "Objective",
        text: "Collect and deliver balls in 60 seconds.",
      },
      {
        label: "My Role",
        text: "Designed the drivetrain and lift, fabricated parts, and tuned runs.",
      },
      {
        label: "Result",
        text: "20 balls in 15 seconds at peak. 6th of 12 teams.",
      },
    ],
    evidence: [
      {
        src: "/CADR.png",
        alt: "Ball retrieval robot CAD assembly",
        contain: true,
      },
      {
        src: "/Field.png",
        alt: "Ball retrieval robot competition field",
      },
    ],
    metrics: [
      { label: "Peak", value: "20 balls / 15 s" },
      { label: "Reliability", value: "~8/10 runs" },
      { label: "Placement", value: "6 / 12" },
    ],
    tags: ["Fusion 360", "Mechanisms", "Laser Cutting", "Testing"],
  },
];

function MetricPill({ label, value }: Metric) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/60">
      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700">
        {label}
      </div>
      <div className="mt-2 break-words text-xl font-semibold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function SnapshotGrid({ snapshots }: { snapshots: ProjectSnapshot[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {snapshots.map((snapshot) => (
        <div
          key={snapshot.label}
          className="rounded-2xl border border-slate-200 bg-white p-4"
        >
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-800">
            {snapshot.label}
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            {snapshot.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function MetaRow({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2"
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
            {item.label}
          </div>
          <div className="mt-1 text-sm leading-5 text-slate-700">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

function MediaFrame({
  media,
  className = "h-64 md:h-80",
  priority = false,
}: {
  media: Media;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 shadow-sm shadow-slate-200/60">
      <div className={`relative w-full ${className}`}>
        {media.type === "video" ? (
          <video
            src={media.src}
            aria-label={media.alt ?? "Project video"}
            controls
            muted
            playsInline
            preload="none"
            className="h-full w-full object-contain bg-slate-950"
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt ?? "Project media"}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`transition duration-500 group-hover:scale-[1.025] ${
              media.contain ? "object-contain p-5" : "object-cover"
            }`}
          />
        )}
      </div>
    </div>
  );
}

function EvidenceStrip({ evidence }: { evidence?: Media[] }) {
  if (!evidence?.length) return null;

  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      {evidence.map((item) => (
        <MediaFrame
          key={item.src}
          media={item}
          className="h-44 md:h-52"
        />
      ))}
    </div>
  );
}

function CompactProjectCard({ project }: { project: ProjectCard }) {
  return (
    <article
      id={project.id}
      className="scroll-mt-24 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60 md:p-6"
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-800">
            {project.eyebrow}
          </div>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-700">{project.role}</p>
          <p className="mt-4 text-base leading-7 text-slate-700">
            {project.outcome}
          </p>

          <div className="mt-4">
            <MetaRow
              items={[
                { label: "Context", value: project.context },
                { label: "Team", value: project.team },
                { label: "Tools", value: project.tools },
              ]}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
            {project.challenge}
          </div>

          <div className="mt-5">
            <SnapshotGrid snapshots={project.snapshots} />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <MetricPill key={metric.label} {...metric} />
            ))}
          </div>

          <div className="mt-5">
            <TagList tags={project.tags} />
          </div>
        </div>

        <div>
          <MediaFrame media={project.media} className="h-72 md:h-[420px]" />
          <EvidenceStrip evidence={project.evidence} />
        </div>
      </div>
    </article>
  );
}

export default function Robotics(){return <main id="main" className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 md:px-10"><div className="mx-auto max-w-7xl"><Link href="/projects" className="inline-link">← All projects</Link><header className="my-8"><p className="eyebrow">Robotics and aerospace</p><h1 className="section-title mt-2">Mechanical systems</h1></header><div className="grid gap-6">{projects.map(project=><CompactProjectCard key={project.id} project={project}/>)}</div></div></main>}