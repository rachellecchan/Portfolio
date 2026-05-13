import SectionLabel from "./SectionLabel";
import ScrollObserver from "./ScrollObserver";

export default function Contact() {
  return (
    <section id="contact" className="relative border-b border-[#E0DAD0] bg-[#FAFAF8]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center pt-2">
            <SectionLabel text="Contact" />
          </div>

          <div className="lg:col-span-11">
            <p className="text-xs tracking-[0.35em] uppercase text-[#6B9E80] mb-5 font-medium">06 — Get in Touch</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left */}
              <ScrollObserver>
                <h2 className="text-6xl sm:text-7xl font-black tracking-tighter text-[#1A1A28] leading-none mb-6">
                  Contact
                  <br />
                  <span className="text-[#6B9E80]">Person</span>
                </h2>
                <p className="text-sm text-[#8A8A85] leading-relaxed max-w-xs mb-8">
                  Open to opportunities in healthcare, finance, private equity, and strategy. Feel free to reach out for internships, full-time roles, or collaborations.
                </p>
                {/* Status badge */}
                <div className="inline-flex items-center gap-2 border border-[#6B9E80]/30 bg-[#6B9E80]/10 px-4 py-2">
                  <span className="w-2 h-2 rounded-full bg-[#6B9E80]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
                  <span className="text-xs tracking-[0.15em] uppercase text-[#6B9E80] font-medium">Open to Opportunities</span>
                </div>
              </ScrollObserver>

              {/* Right */}
              <ScrollObserver delay={100}>
                <div className="flex flex-col border border-[#E0DAD0]">
                  {[
                    {
                      icon: (
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      ),
                      label: "Email",
                      value: "rachellechan1021@gmail.com",
                      href: "mailto:rachellechan1021@gmail.com",
                      color: "#6B9E80",
                    },
                    {
                      icon: (
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      ),
                      label: "LinkedIn",
                      value: "linkedin.com/in/rachellechan",
                      href: "https://linkedin.com/in/rachellechan",
                      color: "#5B8DB8",
                    },
                    {
                      icon: (
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      ),
                      label: "Phone",
                      value: "+852 5392 3880 // +44 7857 196 272",
                      href: "tel:+85253923880",
                      color: "#C4856A",
                    },
                    {
                      icon: (
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                      ),
                      label: "Location",
                      value: "Hong Kong & London, UK",
                      href: null,
                      color: "#8B7EC8",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-5 p-5 border-b border-[#E0DAD0] last:border-b-0 group hover:bg-[#F2EDE4] transition-colors duration-200"
                    >
                      <div
                        className="w-9 h-9 flex items-center justify-center shrink-0 transition-colors duration-200"
                        style={{ color: item.color, backgroundColor: `${item.color}15` }}
                      >
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] tracking-[0.25em] uppercase mb-0.5 font-medium" style={{ color: item.color }}>
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm text-[#1A1A28] hover:text-[#6B9E80] transition-colors truncate block"
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-[#1A1A28]">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollObserver>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
