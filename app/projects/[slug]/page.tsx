import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Rachelle Chan`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prev = projects[currentIndex - 1];
  const next = projects[currentIndex + 1];

  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      {/* Back nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E0DAD0]">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8A8A85] hover:text-[#6B9E80] transition-colors"
          >
            <span>←</span>
            <span>Projects</span>
          </Link>
          <Link
            href="/"
            className="text-xs tracking-[0.25em] uppercase font-semibold text-[#1A1A28] hover:text-[#6B9E80] transition-colors"
          >
            Rachelle Chan
          </Link>
        </div>
      </div>

      {/* Hero banner */}
      <div className="w-full h-72 sm:h-96 relative overflow-hidden flex items-end pt-14"
        style={{ backgroundColor: project.heroBg }}>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(${project.accentColor} 1px,transparent 1px),linear-gradient(90deg,${project.accentColor} 1px,transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Decorative circles */}
        <svg className="absolute bottom-0 right-0 w-64 h-64 opacity-10 translate-x-16 translate-y-16" viewBox="0 0 256 256">
          <circle cx="128" cy="128" r="110" stroke={project.accentColor} strokeWidth="1.5" fill="none" />
          <circle cx="128" cy="128" r="80" stroke={project.accentColor} strokeWidth="1" fill="none" />
          <circle cx="128" cy="128" r="50" stroke={project.accentColor} strokeWidth="0.75" fill="none" />
        </svg>
        {/* Left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: project.accentColor }} />

        <div className="relative max-w-4xl mx-auto px-6 pb-10 w-full">
          {(() => {
            const isLight = project.heroBg === "#6B9E80" || project.heroBg === "#C4856A";
            const tc = isLight ? "#1A1A28" : "#FAFAF8";
            const mc = isLight ? "rgba(26,26,40,0.5)" : "rgba(250,250,248,0.5)";
            const bc = isLight ? "rgba(26,26,40,0.2)" : "rgba(250,250,248,0.2)";
            return (
              <>
                <span className="text-[10px] tracking-[0.3em] uppercase mb-4 inline-block px-2 py-1"
                  style={{ color: project.accentColor, border: `1px solid ${bc}`, backgroundColor: isLight ? "rgba(26,26,40,0.08)" : "rgba(250,250,248,0.08)" }}>
                  {project.category}
                </span>
                <h1 className="text-4xl sm:text-5xl font-black tracking-tighter leading-tight" style={{ color: tc }}>
                  {project.title}
                </h1>
              </>
            );
          })()}
        </div>
        {/* Big number watermark */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[10rem] font-black leading-none select-none pointer-events-none"
          style={{ color: project.accentColor, opacity: 0.07 }}>
          {String(currentIndex + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2">
            {/* Meta row */}
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="text-xs tracking-[0.15em] uppercase border border-[#E0DAD0] px-3 py-1.5 text-[#8A8A85]">
                {project.role}
              </span>
              <span className="text-xs tracking-[0.15em] uppercase border border-[#E0DAD0] px-3 py-1.5 text-[#8A8A85]">
                {project.period}
              </span>
              <span className="text-xs tracking-[0.15em] uppercase border border-[#E0DAD0] px-3 py-1.5 text-[#8A8A85]">
                {project.location}
              </span>
            </div>

            <p className="text-sm text-[#8A8A85] leading-relaxed mb-10">{project.description}</p>

            {/* Bullet points */}
            <div className="mb-10">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B9E80] mb-4 font-medium">Key Contributions</p>
              <ul className="space-y-4">
                {project.bullets.map((b, i) => (
                  <li key={i} className="flex gap-4 text-sm text-[#5A5A55] leading-relaxed">
                    <span
                      className="mt-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ backgroundColor: project.accentColor }}
                    >
                      {i + 1}
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* PDF embed */}
            {project.pdfUrl && (
              <div className="mb-10">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B9E80] mb-4 font-medium">
                  {project.pdfLabel ?? "Document"}
                </p>
                <div className="border border-[#E0DAD0] overflow-hidden" style={{ height: "600px" }}>
                  <iframe
                    src={project.pdfUrl}
                    className="w-full h-full"
                    title={project.pdfLabel ?? "Document"}
                  />
                </div>
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-xs tracking-[0.15em] uppercase text-[#8A8A85] hover:text-[#6B9E80] transition-colors"
                >
                  <span>↗</span>
                  <span>Open in new tab</span>
                </a>
              </div>
            )}

            {/* LinkedIn link */}
            {project.linkedInUrl && (
              <div className="mb-6">
                <a
                  href={project.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 text-white text-xs tracking-[0.2em] uppercase transition-opacity hover:opacity-80"
                  style={{ backgroundColor: "#0A66C2" }}
                >
                  View on LinkedIn
                  <span>↗</span>
                </a>
              </div>
            )}

            {/* External link */}
            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 text-white text-xs tracking-[0.2em] uppercase transition-opacity hover:opacity-80"
                style={{ backgroundColor: project.accentColor }}
              >
                {project.externalLabel ?? "View External Link"}
                <span>↗</span>
              </a>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Organisation card */}
            <div className="border border-[#E0DAD0] p-5 mb-6">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B9E80] mb-3 font-medium">Organisation</p>
              <p className="text-sm font-bold text-[#1A1A28]">{project.org}</p>
              <p className="text-xs text-[#8A8A85] mt-1">{project.role}</p>
              <div className="mt-3 h-px bg-[#E0DAD0]" />
              <p className="text-xs text-[#8A8A85] mt-3">{project.period}</p>
              <p className="text-xs text-[#A8A39A]">{project.location}</p>
            </div>

            {/* Skills */}
            <div className="border border-[#E0DAD0] p-5">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B9E80] mb-4 font-medium">Skills</p>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[9px] tracking-[0.15em] uppercase px-2 py-1 font-medium"
                    style={{
                      color: project.accentColor,
                      backgroundColor: `${project.accentColor}15`,
                      border: `1px solid ${project.accentColor}30`,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next */}
        <div className="mt-16 pt-8 border-t border-[#E0DAD0] grid grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group border border-[#E0DAD0] p-5 hover:border-[#6B9E80] transition-colors duration-200"
            >
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#8A8A85] mb-2">← Previous</p>
              <p className="text-sm font-bold text-[#1A1A28] group-hover:text-[#6B9E80] transition-colors">{prev.title}</p>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group border border-[#E0DAD0] p-5 hover:border-[#6B9E80] transition-colors duration-200 text-right"
            >
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#8A8A85] mb-2">Next →</p>
              <p className="text-sm font-bold text-[#1A1A28] group-hover:text-[#6B9E80] transition-colors">{next.title}</p>
            </Link>
          ) : <div />}
        </div>
      </div>
    </main>
  );
}
