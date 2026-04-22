import { cn } from "@/lib/utils";

interface Props {
  number?: string;
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel = ({ number, children, className }: Props) => (
  <div className={cn("flex items-center gap-4 mb-10", className)}>
    {number && (
      <span className="font-mono text-sm font-bold text-accent-ai">{number}</span>
    )}
    <span className="section-label !text-[0.95rem] !text-ink !font-bold !tracking-[0.35em]">
      {children}
    </span>
    <span className="flex-1 h-px bg-ink/30" />
  </div>
);