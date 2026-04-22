import { SectionLabel } from "./SectionLabel";
import { insights } from "@/data/insights";
import { categoryBorder, categoryAccent } from "@/lib/categories";
import { cn } from "@/lib/utils";

export const InsightsTeaser = () => (
  <section className="paper-grain py-24 md:py-32 border-y border-border">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <SectionLabel number="06">Writing</SectionLabel>
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {insights.map((post) => (
          <a
            key={post.slug}
            href="#"
            className={cn(
              "group block bg-surface border-t-2 p-7 transition-all duration-300 hover:-translate-y-1",
              categoryBorder[post.category],
            )}
          >
            <div className="flex items-center justify-between mb-5 font-mono text-[10px] text-ink-muted tracking-widest">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <h3
              className={cn(
                "font-display text-xl font-extrabold leading-tight text-ink mb-3 transition-colors",
                "group-hover:" + categoryAccent[post.category],
              )}
            >
              {post.title}
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {post.excerpt}
            </p>
          </a>
        ))}
      </div>
    </div>
  </section>
);