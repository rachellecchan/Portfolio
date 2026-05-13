import SectionLabel from "./SectionLabel";
import ScrollObserver from "./ScrollObserver";

const experiences = [
  {
    company: "Delos Capital",
    subtitle: "BioTech Venture Capital",
    role: "Summer Intern",
    location: "Hong Kong",
    period: "Jul 2025 — Present",
    tag: "VC",
    color: "#6B9E80",
    bullets: [
      "Conducted due diligence on 4+ biotech startups, evaluating clinical trial design, market sizing, and competitor benchmarks to support investment decisions across a $100M+ portfolio.",
      "Tracked IRR, MOIC, and clinical progress across 15+ portfolio companies; built a comprehensive fund teardown analysing stage, indication, geography, and exit potential.",
      "Supported quarterly updates and LP communications through rigorous portfolio monitoring and reporting.",
    ],
  },
  {
    company: "Health Bureau",
    subtitle: "HKSAR Government",
    role: "Administrative Service Summer Intern",
    location: "Hong Kong",
    period: "Aug 2025 — Sep 2025",
    tag: "Policy",
    color: "#C4856A",
    bullets: [
      "Conducted manpower policy research and prepared briefing notes on public health initiatives, contributing to evidence-based recommendations for healthcare development in Hong Kong.",
      "Delivered a presentation directly to the Division Head on the establishment of a third medical school, informing discussions on future healthcare manpower planning.",
      "Attended closed-door events with the Secretary for Health, gaining exposure to senior-level policy discussions on Hong Kong's healthcare system and reform priorities.",
    ],
  },
  {
    company: "Imperial College London",
    subtitle: "Industrial Partners & Commercialisation",
    role: "Placement Intern",
    location: "London",
    period: "Oct 2024 — Present",
    tag: "Strategy",
    color: "#6B9E80",
    bullets: [
      "Performed in-depth analysis of the Organoid market, highlighting emerging trends, opportunities, and competitive environment to identify strategic initiatives.",
      "Organised and led discussions with Imperial researchers, culminating in a comprehensive capability map of Imperial's organoid network for GSK's project selection.",
      "Compiled customised wishlists for prospective corporate partners, detailing collaborative opportunities aligning academic strengths with industrial requirements.",
    ],
  },
  {
    company: "Ally Bridge Group",
    subtitle: "Healthcare Investment Management",
    role: "Private Equity Summer Intern",
    location: "Hong Kong",
    period: "Jul 2024 — Aug 2024",
    tag: "PE",
    color: "#C4856A",
    bullets: [
      "Summarised key takeaways and action items from client meetings of a surgical company with AUM of USD 3 billion.",
      "Conducted in-depth research on prospective investment funds, analysing financial reports, investment portfolios, and fund manager credentials.",
      "Spearheaded investor relations efforts by producing tailored marketing materials including pitch decks and fund fact sheets to attract new LPs.",
    ],
  },
  {
    company: "Lioner International Group",
    subtitle: "Insurance, Trust & Family Office",
    role: "Marketing Summer Intern",
    location: "Hong Kong",
    period: "Aug 2024 — Sep 2024",
    tag: "Marketing",
    color: "#6B9E80",
    bullets: [
      "Assisted in the planning of Private Bank events, ensuring seamless execution and high-level client engagement.",
      "Developed creative digital designs for event management materials and corporate gifts, enhancing brand visibility.",
      "Conducted comprehensive market research analysing industrial trends and competitor strategies for ultra-high-net-worth client targeting.",
    ],
  },
  {
    company: "INVESCO",
    subtitle: "Investment Management",
    role: "Fixed Income Summer Intern",
    location: "Hong Kong",
    period: "Jul 2023 — Aug 2023",
    tag: "Fixed Income",
    color: "#C4856A",
    bullets: [
      "Prepared detailed daily Buy & Sell trade reports for bonds, including the Invesco India Government Bond valued at HKD $300M.",
      "Conducted Sovereign Market Research collaborating with Credit Rating Agencies and Sell-Side Banks, presenting to Senior Portfolio Managers and Traders.",
      "Compiled and updated Real Estate Holding Data to ease monitoring of property sales in second and third tier countries.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative border-b border-[#E0DAD0] bg-[#F2EDE4]/30">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="Experience" />
          </div>

          <div className="lg:col-span-11">
            <ScrollObserver>
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">02 — Work</p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-[#1A1A28] mb-12 leading-none">
                Professional
                <br />
                Experience
              </h2>
            </ScrollObserver>

            {/* Timeline container */}
            <div className="relative">
              {/* Vertical roadmap line — positioned in the left gutter of the grid */}
              <div className="hidden md:block absolute left-[calc(25%-1px)] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#E0DAD0] to-transparent" />

              <div className="space-y-0">
                {experiences.map((exp, i) => (
                  <ScrollObserver key={i} delay={i * 60}>
                    <div className="group grid grid-cols-1 md:grid-cols-12 border-t border-[#E0DAD0] py-8 hover:bg-white/60 transition-colors duration-300 -mx-6 px-6 relative">

                      {/* Left meta */}
                      <div className="md:col-span-3 mb-4 md:mb-0 md:pr-8 relative">
                        <p className="text-xs tracking-[0.2em] uppercase text-[#8A8A85] mb-1">{exp.period}</p>
                        <p className="text-xs text-[#A8A39A]">{exp.location}</p>
                        <div className="mt-3">
                          <p className="text-base font-bold text-[#1A1A28] leading-tight">{exp.company}</p>
                          <p className="text-xs text-[#8A8A85] mt-0.5">{exp.subtitle}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          <span
                            className="inline-block text-[9px] tracking-[0.2em] uppercase px-2 py-1 font-medium"
                            style={{ color: exp.color, border: `1px solid ${exp.color}40`, backgroundColor: `${exp.color}10` }}
                          >
                            {exp.tag}
                          </span>
                          <span className="inline-block text-[9px] tracking-[0.15em] uppercase border border-[#E0DAD0] px-2 py-1 text-[#8A8A85]">
                            {exp.role}
                          </span>
                        </div>

                        {/* Roadmap node — sits on the timeline line */}
                        <div className="hidden md:flex absolute -right-[1px] top-1/2 -translate-y-1/2 translate-x-1/2 flex-col items-center z-10">
                          {/* Outer ring */}
                          <div
                            className="w-3 h-3 rounded-full border-2 bg-[#FAFAF8] transition-all duration-300 group-hover:scale-125"
                            style={{ borderColor: exp.color }}
                          />
                          {/* Year label to the right of node */}
                          <span
                            className="absolute left-5 text-[9px] tracking-[0.15em] whitespace-nowrap font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            style={{ color: exp.color }}
                          >
                            {exp.period.split("—")[0].trim()}
                          </span>
                        </div>
                      </div>

                      {/* Right bullets */}
                      <div className="md:col-span-9 md:pl-8">
                        <ul className="space-y-3">
                          {exp.bullets.map((b, j) => (
                            <li key={j} className="flex gap-3 text-sm text-[#8A8A85] leading-relaxed">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: exp.color }}
                              />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </ScrollObserver>
                ))}
                <div className="border-t border-[#E0DAD0]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
