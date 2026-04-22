import { cn } from "@/lib/utils";

interface Props {
  number?: string;
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel = ({ number, children, className }: Props) => (
  <div className={cn("flex items-center gap-4 mb-8", className)}>
    {number && (
      <span className="font-mono text-[11px] text-ink-muted">{number}</span>
    )}
    <span className="section-label">{children}</span>
    <span className="flex-1 h-px bg-border" />
  </div>
);