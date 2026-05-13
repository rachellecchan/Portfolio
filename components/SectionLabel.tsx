interface Props {
  text: string;
}

export default function SectionLabel({ text }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 mt-1">
      <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#6B9E80]" />
      <span
        className="text-[9px] tracking-[0.4em] uppercase text-[#6B9E80] font-medium"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        {text}
      </span>
      <div className="w-px h-8 bg-gradient-to-t from-transparent to-[#6B9E80]" />
    </div>
  );
}
