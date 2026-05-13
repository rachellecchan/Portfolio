import Image from "next/image";
import ScrollObserver from "./ScrollObserver";
import SectionLabel from "./SectionLabel";

const stats = [
  { value: "BSc", label: "Medical Biosciences with Management", color: "text-[#6B9E80]" },
  { value: "6+", label: "Internships", color: "text-[#C4856A]" },
  { value: "HK & UK", label: "Based", color: "text-[#1A1A28]" },
];

export default function About() {
  return (
    <section id="about" className="relative border-b border-[#E0DAD0] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="About Me" />
          </div>

          {/* Main text */}
          <div className="lg:col-span-7">
            <ScrollObserver>
              <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">01 — About</p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-[#1A1A28] mb-8 leading-none">
                About Me
              </h2>
            </ScrollObserver>

            <ScrollObserver delay={100}>
              <div className="space-y-4 text-sm text-[#8A8A85] leading-relaxed">
                <p>
                  I am a final-year Medical Biosciences with Management student at{" "}
                  <strong className="text-[#1A1A28] font-semibold">Imperial College London</strong>, with a
                  strong interest in the intersection of healthcare, finance, and business strategy. I am driven
                  by a desire to apply scientific knowledge to real-world commercial and policy challenges.
                </p>
                <p>
                  My experience spans healthcare private equity, investment management, venture capital, and
                  public health policy across both Hong Kong and the United Kingdom. I have worked with firms
                  managing portfolios worth billions of dollars, and contributed to evidence-based policy
                  briefings at the government level.
                </p>
                <p>
                  I am particularly passionate about healthcare innovation, sustainable investment, and building
                  meaningful connections between academia and industry. I thrive in fast-paced environments
                  that require both analytical rigour and creative thinking.
                </p>
                <p>
                  Beyond the professional, those who know me best describe me as someone who brings energy into
                  any room — naturally, not by effort. I am optimistic by nature, quick to move forward rather
                  than dwell on setbacks, and genuinely love meeting people from all walks of life. Whether in
                  a boardroom or a coffee shop, I find that real conversations are where the most interesting
                  things happen.
                </p>
              </div>
            </ScrollObserver>

            {/* Education card */}
            <ScrollObserver delay={200}>
              <div className="mt-10 border border-[#E0DAD0] p-6 hover:border-[#6B9E80] transition-colors duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#6B9E80] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#6B9E80] mb-3 font-medium">Education</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#1A1A28]">Imperial College London</p>
                    <p className="text-sm text-[#8A8A85]">BSc Medical Biosciences with Management</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#8A8A85]">Oct 2022 — Jun 2026</p>
                    <p className="text-xs text-[#A8A39A]">London, United Kingdom</p>
                  </div>
                </div>
              </div>
            </ScrollObserver>
          </div>

          {/* Right — photo + stats */}
          <ScrollObserver delay={150} className="lg:col-span-4 flex flex-col gap-4 lg:pt-20">
            {/* Profile photo */}
            <div className="w-4/5 mx-auto aspect-[3/4] border border-[#E0DAD0] relative overflow-hidden bg-gradient-to-b from-[#E8E3DA] to-[#F2EDE4] group">
              <Image
                src="/rachelle.jpg"
                alt="Rachelle Chan"
                fill
                className="object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.02]"
                style={{ objectPosition: "50% 15%" }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Overlay label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1A1A28]/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs tracking-[0.2em] uppercase text-white">Rachelle Chan</p>
                <p className="text-[10px] text-[#A8C9B5]">Imperial College London</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 border border-[#E0DAD0] divide-x divide-[#E0DAD0]">
              {stats.map((s) => (
                <div key={s.label} className="p-4 text-center hover:bg-[#F2EDE4] transition-colors duration-200">
                  <p className={`text-base font-black leading-none ${s.color}`}>{s.value}</p>
                  <p className="text-[8px] tracking-[0.1em] uppercase text-[#8A8A85] mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </ScrollObserver>
        </div>
      </div>
    </section>
  );
}
