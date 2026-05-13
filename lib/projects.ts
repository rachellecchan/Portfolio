export interface Project {
  slug: string;
  title: string;
  org: string;
  role: string;
  period: string;
  location: string;
  category: string;
  tagline: string;
  description: string;
  bullets: string[];
  skills: string[];
  heroBg: string;            // Background color for detail page hero
  accentColor: string;       // hex for accent elements on detail page
  externalUrl?: string;
  externalLabel?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  linkedInUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "vitalspan-medical",
    title: "VitalSpan Medical",
    org: "VitalSpan Medical",
    role: "Undergraduate Research Analyst",
    period: "Feb 2025 — Present",
    location: "Hong Kong, China",
    category: "MedTech & Digital Therapies",
    tagline: "APAC market research on neurological diseases & cancer, with a 20+ slide AI healthcare pitch deck.",
    description:
      "As an Undergraduate Research Analyst at VitalSpan Medical, I conducted in-depth market intelligence on high-growth MedTech and Digital Therapy sectors across the Asia-Pacific region, and independently produced investor-grade materials to support the company's OASES initiative.",
    bullets: [
      "Compiled in-depth market research on neurological diseases & cancer in the APAC market, analysing statistical demand and growth trends in MedTech & Digital Therapies to support business strategy.",
      "Independently produced a 20+ slide pitch deck from scratch for VitalSpan's OASES initiative, synthesising data on 3 AI-driven healthcare companies — YIWEI Medical, Petal Surgical, and CanCertain — to showcase market opportunities and technology differentiation.",
    ],
    skills: ["Market Research", "MedTech", "Pitch Deck", "AI Healthcare", "APAC Analysis", "Data Synthesis"],
    heroBg: "#1A1A28",
    accentColor: "#6B9E80",
    pdfUrl: "/vitalspan-pitch-deck.pdf",
    pdfLabel: "View Pitch Deck",
  },
  {
    slug: "mazecare-ai",
    title: "Mazecare AI",
    org: "Mazecare",
    role: "Analyst",
    period: "Mar 2026 — Present",
    location: "Hong Kong",
    category: "AI Healthcare Platform",
    tagline: "Presenting AI-driven healthcare platform demos to clients and conducting competitive market research.",
    description:
      "Mazecare is an AI-powered healthcare management platform that streamlines clinical workflows and patient engagement. As an Analyst, I represent the platform to prospective clients and provide competitive intelligence to support product and commercial strategy.",
    bullets: [
      "Presented AI platform demos to healthcare clients, communicating the value proposition of Mazecare's intelligent workflow automation tools.",
      "Conducted competitive market research to benchmark Mazecare's capabilities against market alternatives, informing strategic positioning.",
    ],
    skills: ["AI Platforms", "Client Demos", "Competitive Research", "Healthcare Tech", "Strategic Positioning"],
    heroBg: "#6B9E80",
    accentColor: "#4A7A62",
    externalUrl: "https://www.mazecare.com/",
    externalLabel: "Visit Mazecare",
  },
  {
    slug: "nmn-investment-research",
    title: "NMN Investment Research",
    org: "Global Sustainable Investments Research",
    role: "Undergraduate Research Analyst",
    period: "Feb 2023 — Present",
    location: "London, United Kingdom",
    category: "Sustainable Investment",
    tagline: "Market research on NMN anti-aging medicine for a Japanese supplement company, presented to investors.",
    description:
      "At Global Sustainable Investments Research, I produced investment-grade market intelligence on Nicotinamide Mononucleotide (NMN) — an emerging anti-aging compound — and explored pathways for academic-industry collaboration to support an early-stage Japanese NMN supplement company.",
    bullets: [
      "Carried out market research regarding Nicotinamide mononucleotide (NMN) anti-aging medicine and presented findings to potential investors of a Japanese NMN Supplement Company.",
      "Explored potential collaborations with academia and the NMN industry, and examined the value of the company's investment proposition.",
    ],
    skills: ["Life Sciences", "Investment Research", "ESG", "Stakeholder Engagement", "Academic-Industry Liaison"],
    heroBg: "#2A1F1A",
    accentColor: "#C4856A",
  },
  {
    slug: "healthcare-policy-brief",
    title: "Healthcare Manpower Policy Brief",
    org: "Health Bureau, HKSAR Government",
    role: "Administrative Service Summer Intern",
    period: "Aug 2025 — Sep 2025",
    location: "Hong Kong, China",
    category: "Public Health Policy",
    tagline: "Evidence-based policy briefing on Hong Kong's third medical school, presented to government leadership.",
    description:
      "During my internship at the Health Bureau of the HKSAR Government, I contributed to shaping healthcare manpower policy at the senior government level — conducting research, writing policy briefs, and presenting directly to senior officials on the question of establishing a third medical school in Hong Kong.",
    bullets: [
      "Conducted manpower policy research and prepared briefing notes on public health initiatives, contributing to evidence-based recommendations for healthcare development in Hong Kong.",
      "Delivered a presentation directly to the Division Head on the establishment of a third medical school, providing analysis that informed discussions on future healthcare manpower planning.",
      "Attended closed-door events with the Secretary for Health, gaining exposure to senior-level policy discussions on Hong Kong's healthcare system and reform priorities.",
    ],
    skills: ["Policy Analysis", "Public Health", "Research", "Government", "Presentation", "Briefing Notes"],
    heroBg: "#6B9E80",
    accentColor: "#4A7A62",
    pdfUrl: "/health-bureau-research.pdf",
    pdfLabel: "Research Paper",
  },
  {
    slug: "climate-pre-accelerator",
    title: "Climate Pre-Accelerator Programme",
    org: "Imperial Climate Entrepreneurs Club",
    role: "Project Manager",
    period: "Oct 2024 — Jul 2025",
    location: "London, United Kingdom",
    category: "Climate & Entrepreneurship",
    tagline: "UK's largest student climate accelerator — managing a 3-month programme to launch climate startups.",
    description:
      "As Project Manager for the Imperial Climate Entrepreneurs Club, I led the delivery of the UK's largest student-run climate Pre-Accelerator Programme — a structured 3-month initiative enabling participants to build and pitch their own climate startups, culminating in a competitive Demo Day.",
    bullets: [
      "Facilitated a three-month flagship Climate Pre-Accelerator Programme, the UK's largest student climate accelerator, enabling participants to develop their own climate startups culminating in a competitive pitch day.",
      "Established partnerships with various sponsor companies for funding and support, and collaborated with universities across the UK, elevating programme resources and creating valuable networking opportunities for participants.",
    ],
    skills: ["Programme Management", "Partnerships", "Sustainability", "Leadership", "Cross-University Collaboration", "Sponsorship"],
    heroBg: "#1D2B22",
    accentColor: "#6B9E80",
    externalUrl: "https://www.climateentrepreneurs.uk/pre-accelerator-2024",
    externalLabel: "View Programme",
    linkedInUrl: "https://www.linkedin.com/posts/activity-7314120977032839168-CD6E?utm_source=share&utm_medium=member_desktop&rcm=ACoAADcN4y8B3x92F9yQPtoqqBwYbi-KBF0ZeHY",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
