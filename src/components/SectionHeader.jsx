import ScrollReveal from "./ScrollReveal";

export default function SectionHeader({ tag, title, description, light = false, centered = true }) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} mb-12 lg:mb-16`}>
      <ScrollReveal>
        <span
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 border ${
            light
              ? "bg-brand/15 text-brand border-brand/25"
              : "bg-brand/10 text-brand border-brand/20"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          {tag}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h2
          className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight ${
            light ? "text-white" : "text-white"
          }`}
        >
          {title}
        </h2>
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={0.2}>
          <p className={`text-lg leading-relaxed ${light ? "text-gray" : "text-gray"}`}>
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
