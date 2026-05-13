export default function Footer() {
  return (
    <footer className="border-t border-[#E0DAD0] py-8 bg-[#1A1A28]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#8A8A85]">
          Chan Sze Huen Rachelle — Portfolio 2026
        </p>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#6B9E80]" />
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#8A8A85]">
            Imperial College London — BSc Medical Biosciences with Management
          </p>
        </div>
      </div>
    </footer>
  );
}
