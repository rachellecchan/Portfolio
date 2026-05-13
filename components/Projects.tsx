import Link from "next/link";
import SectionLabel from "./SectionLabel";
import ScrollObserver from "./ScrollObserver";
import { projects } from "@/lib/projects";

// Each card gets a theme — sage green + beige/cream only
const cardThemes = [
  { bg: "#F2EDE4", accent: "#4A7A62", label: "#4A7A62", shape: "circle" },
  { bg: "#6B9E80", accent: "#FAFAF8", label: "#D4EDE0", shape: "lines" },
  { bg: "#F2EDE4", accent: "#4A7A62", label: "#4A7A62", shape: "dots" },
  { bg: "#6B9E80", accent: "#FAFAF8", label: "#D4EDE0", shape: "grid" },
  { bg: "#E8E3DA", accent: "#6B9E80", label: "#4A7A62", shape: "circle" },
];

const cardSizes = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];

function ShapeDecor({ shape, accent }: { shape: string; accent: string }) {
  if (shape === "circle") return (
    <svg className="absolute bottom-0 right-0 w-48 h-48 opacity-10 translate-x-12 translate-y-12" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="90" stroke={accent} strokeWidth="1.5" fill="none" />
      <circle cx="100" cy="100" r="65" stroke={accent} strokeWidth="1" fill="none" />
      <circle cx="100" cy="100" r="40" stroke={accent} strokeWidth="0.75" fill="none" />
    </svg>
  );
  if (shape === "lines") return (
    <svg className="absolute top-0 right-0 w-40 h-full opacity-10" viewBox="0 0 160 400" preserveAspectRatio="none">
      {[0,16,32,48,64,80,96,112,128,144,160].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="400" stroke={accent} strokeWidth="1" />
      ))}
    </svg>
  );
  if (shape === "dots") return (
    <svg className="absolute bottom-4 right-4 w-28 h-28 opacity-15" viewBox="0 0 112 112">
      {[0,1,2,3,4,5,6].map((row) =>
        [0,1,2,3,4,5,6].map((col) => (
          <circle key={`${row}-${col}`} cx={col * 16 + 8} cy={row * 16 + 8} r="2" fill={accent} />
        ))
      )}
    </svg>
  );
  if (shape === "grid") return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {[0,50,100,150,200,250,300].map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke={accent} strokeWidth="1" />
      ))}
      {[0,50,100,150,200,250,300,350,400].map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="300" stroke={accent} strokeWidth="1" />
      ))}
    </svg>
  );
  return null;
}

export default function Projects() {
  return (
    <section id="projects" className="relative border-b border-[#E0DAD0] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="Projects" />
          </div>

          <div className="lg:col-span-11">
            <ScrollObserver>
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">03 — Work</p>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
                <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-[#1A1A28] leading-none">
                  Selected
                  <br />
                  Projects
                </h2>
                <p className="text-xs text-[#8A8A85] max-w-xs">
                  Click any card to explore the full project detail, skills, and outcomes.
                </p>
              </div>
            </ScrollObserver>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 auto-rows-[220px]">
              {projects.map((project, i) => {
                const theme = cardThemes[i % cardThemes.length];
                const isLight = theme.bg === "#6B9E80" || theme.bg === "#F2EDE4" || theme.bg === "#E8E3DA";
                const textColor = isLight ? "#1A1A28" : "#FAFAF8";
                const mutedColor = isLight ? "rgba(26,26,40,0.55)" : "rgba(250,250,248,0.55)";
                const tagBg = isLight ? "rgba(26,26,40,0.12)" : "rgba(250,250,248,0.12)";
                const tagBorder = isLight ? "rgba(26,26,40,0.25)" : "rgba(250,250,248,0.2)";

                return (
                  <ScrollObserver
                    key={project.slug}
                    delay={i * 80}
                    className={`${cardSizes[i] ?? "md:col-span-6"}`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group block h-full relative overflow-hidden"
                      style={{ backgroundColor: theme.bg }}
                    >
                      {/* Decorative SVG shape */}
                      <ShapeDecor shape={theme.shape} accent={theme.accent} />

                      {/* Thin accent border on left edge */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: theme.accent }}
                      />

                      {/* Top-right accent dot cluster */}
                      <div className="absolute top-5 right-5 flex gap-1.5 opacity-40">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.5 }} />
                      </div>

                      {/* Content */}
                      <div className="relative h-full flex flex-col justify-between p-6 pl-8">
                        <div className="flex items-start justify-between">
                          <span
                            className="text-[9px] tracking-[0.3em] uppercase font-medium px-2 py-1"
                            style={{ color: theme.accent, backgroundColor: tagBg, border: `1px solid ${tagBorder}` }}
                          >
                            {project.category}
                          </span>
                          {project.externalUrl && (
                            <span className="text-[9px] tracking-[0.2em] uppercase px-2 py-1"
                              style={{ color: mutedColor, backgroundColor: tagBg, border: `1px solid ${tagBorder}` }}>
                              ↗
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-xl font-black leading-tight mb-2 transition-opacity duration-200 group-hover:opacity-80"
                            style={{ color: textColor }}>
                            {project.title}
                          </h3>
                          <p className="text-xs leading-relaxed line-clamp-2 mb-4"
                            style={{ color: mutedColor }}>
                            {project.tagline}
                          </p>

                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.skills.slice(0, 3).map((s) => (
                              <span key={s}
                                className="text-[9px] tracking-[0.1em] uppercase px-2 py-0.5"
                                style={{ color: mutedColor, backgroundColor: tagBg }}>
                                {s}
                              </span>
                            ))}
                            {project.skills.length > 3 && (
                              <span className="text-[9px]" style={{ color: mutedColor }}>
                                +{project.skills.length - 3}
                              </span>
                            )}
                          </div>

                          {/* CTA */}
                          <div className="flex items-center gap-2 transition-all duration-300 group-hover:gap-3"
                            style={{ color: theme.accent }}>
                            <div className="w-4 h-px" style={{ backgroundColor: theme.accent }} />
                            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
                              View Project
                            </span>
                            <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </div>

                      {/* Watermark number */}
                      <div className="absolute top-1/2 right-4 -translate-y-1/2 text-[7rem] font-black leading-none select-none pointer-events-none"
                        style={{ color: theme.accent, opacity: 0.07 }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                    </Link>
                  </ScrollObserver>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
