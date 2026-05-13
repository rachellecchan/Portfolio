import SectionLabel from "./SectionLabel";
import ScrollObserver from "./ScrollObserver";

const categories = [
  {
    title: "Finance & Investment",
    accent: "#6B9E80",
    skills: ["Private Equity", "Venture Capital", "Fixed Income", "Financial Modelling", "DCF Analysis", "WACC / IRR / MOIC", "Due Diligence", "Portfolio Management", "Investor Relations", "LP Communications"],
  },
  {
    title: "Research & Analysis",
    accent: "#5B8DB8",
    skills: ["Market Research", "Competitive Analysis", "Scientific Literature Review", "Sovereign Market Research", "Policy Analysis", "ESG Research", "Equity Research", "MedTech Analysis"],
  },
  {
    title: "Communication",
    accent: "#C4856A",
    skills: ["Briefing Notes", "Pitch Decks", "Fund Fact Sheets", "Stakeholder Presentations", "Capability Mapping", "Event Management", "Public Speaking", "Client Engagement"],
  },
  {
    title: "Technical & Tools",
    accent: "#8B7EC8",
    skills: ["Microsoft Excel", "PowerPoint", "AnnotSV Software", "Bloomberg (Exposure)", "Data Visualisation", "Financial Reporting", "Digital Design", "Python (Basic)"],
  },
  {
    title: "Leadership",
    accent: "#5EA07A",
    skills: ["Programme Management", "Event Organisation", "Partnership Development", "Cross-University Collaboration", "Team Leadership", "Sponsorship Acquisition"],
  },
  {
    title: "Languages",
    accent: "#A8956B",
    skills: ["English (Fluent)", "Cantonese (Native)", "Mandarin (Proficient)"],
  },
];

const societies = [
  { org: "Imperial VC & PE Society", role: "Head of Events and Publicity", period: "Oct 2024 — Present", note: "Organised and led 10+ flagship events for 200+ members, including speaker panels, networking sessions, and firm visits with top VC and PE professionals", color: "#6B9E80" },
  { org: "Imperial Finance Society", role: "Head of Careers", period: "Oct 2024 — Present", note: "Curated and hosted high-profile fireside chats and career workshops with senior professionals from Deutsche Bank, UBS, and Citadel, connecting students with industry leaders", color: "#5B8DB8" },
  { org: "Imperial Climate Entrepreneurs Club", role: "Project Manager", period: "Oct 2024 — Jul 2025", note: "Led the UK's largest student-run climate Pre-Accelerator Programme, managing a 3-month cohort from ideation to Demo Day pitch", color: "#5EA07A" },
  { org: "Imperial QT Capital", role: "Junior Research Analyst", period: "Oct 2023 — Jul 2024", note: "Conducted equity research and pitched investment theses to 100+ members; built a financial model on Novo Nordisk analysing GLP-1 market dynamics and valuation", color: "#8B7EC8" },
];

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-[#E0DAD0] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="Skills" />
          </div>

          <div className="lg:col-span-11">
            <ScrollObserver>
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">04 — Toolkit</p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-[#1A1A28] mb-12 leading-none">
                Skills &<br />Toolkit
              </h2>
            </ScrollObserver>

            <ScrollObserver animation="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E0DAD0]">
              {categories.map((cat) => (
                <div key={cat.title} className="bg-[#FAFAF8] p-6 hover:bg-[#F2EDE4] transition-colors duration-200 group">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.accent }} />
                    <p className="text-[10px] tracking-[0.3em] uppercase font-semibold" style={{ color: cat.accent }}>
                      {cat.title}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs text-[#5A5A55] border border-[#E0DAD0] px-3 py-1.5 hover:text-[#1A1A28] transition-colors duration-150 cursor-default group-hover:border-[#D0CCC4]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </ScrollObserver>

            {/* Leadership */}
            <ScrollObserver delay={200}>
              <div className="mt-16">
                <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-6 font-medium">Leadership & Societies</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {societies.map((l) => (
                    <div
                      key={l.org}
                      className="border border-[#E0DAD0] p-5 hover:border-opacity-60 transition-all duration-200 group relative overflow-hidden"
                      style={{ borderColor: `${l.color}30` }}
                    >
                      <div
                        className="absolute top-0 left-0 w-full h-1 opacity-60"
                        style={{ background: `linear-gradient(90deg, ${l.color}, transparent)` }}
                      />
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#1A1A28]">{l.org}</p>
                          <p className="text-xs mt-0.5" style={{ color: l.color }}>{l.role}</p>
                        </div>
                        <p className="text-[10px] text-[#8A8A85] text-right shrink-0">{l.period}</p>
                      </div>
                      <p className="text-xs text-[#8A8A85] mt-3 italic">{l.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollObserver>
          </div>
        </div>
      </div>
    </section>
  );
}
