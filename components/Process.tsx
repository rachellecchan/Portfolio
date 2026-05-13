import SectionLabel from "./SectionLabel";
import ScrollObserver from "./ScrollObserver";

const steps = [
  {
    number: "01",
    title: "Research",
    icon: "◎",
    description: "I begin by building a thorough understanding of the subject — whether that's a market, a company, or a policy challenge. I draw on scientific literature, financial reports, and industry sources to frame the problem correctly.",
    color: "#6B9E80",
  },
  {
    number: "02",
    title: "Analyse",
    icon: "◈",
    description: "With a solid foundation in place, I examine the data critically — identifying trends, evaluating competitive landscapes, and applying financial or strategic frameworks to extract meaningful insights.",
    color: "#5B8DB8",
  },
  {
    number: "03",
    title: "Communicate",
    icon: "◇",
    description: "I translate complex findings into clear, compelling narratives. Whether through briefing notes, pitch decks, or presentations to senior stakeholders, I ensure insights are delivered with precision and impact.",
    color: "#C4856A",
  },
  {
    number: "04",
    title: "Deliver",
    icon: "◉",
    description: "I focus on actionable outputs — capability maps, investment recommendations, policy briefs, or event programmes — that create genuine value and drive decisions for clients, colleagues, and communities.",
    color: "#8B7EC8",
  },
];

export default function Process() {
  return (
    <section className="relative border-b border-[#E0DAD0] bg-[#F2EDE4]/40">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="Process" />
          </div>

          <div className="lg:col-span-11">
            <ScrollObserver>
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">05 — Approach</p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-[#1A1A28] mb-12 leading-none">
                Working
                <br />
                Style
              </h2>
            </ScrollObserver>

            <ScrollObserver animation="stagger" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="group bg-[#FAFAF8] border border-[#E0DAD0] p-7 flex flex-col hover:bg-[#1A1A28] transition-all duration-400 cursor-default"
                  style={{ transitionDuration: "350ms" }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl" style={{ color: step.color }}>{step.icon}</span>
                    <span className="text-xs font-bold text-[#E0DAD0] group-hover:text-[#3A3A50] transition-colors">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A28] group-hover:text-white transition-colors mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#8A8A85] group-hover:text-[#8A8A85] transition-colors leading-relaxed flex-1">
                    {step.description}
                  </p>
                  <div
                    className="mt-5 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                    style={{ backgroundColor: step.color }}
                  />
                </div>
              ))}
            </ScrollObserver>
          </div>
        </div>
      </div>
    </section>
  );
}
