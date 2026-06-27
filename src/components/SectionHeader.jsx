import ScrollReveal from "./ScrollReveal";

export default function SectionHeader({ tag, title, description, light = false, centered = true }) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""} mb-12 lg:mb-16`}>
      <ScrollReveal>
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
            light ? "bg-brand/20 text-brand" : "bg-brand/10 text-brand"
          }`}
        >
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
