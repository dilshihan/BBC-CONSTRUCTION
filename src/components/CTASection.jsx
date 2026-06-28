import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CTASection({
  title = "Ready to Build Something Exceptional?",
  description = "Partner with BBC Construction for world-class engineering, safety, and project delivery.",
  buttonText = "Start Your Project",
  buttonLink = "/contact",
}) {
  return (
    <section className="section-padding bg-dark-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-secondary/10" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {title}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-gray text-lg mb-8 max-w-2xl mx-auto">{description}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Link
            to={buttonLink}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-light hover:to-brand text-dark font-bold rounded-full transition-all hover:gap-4 shadow-lg shadow-brand/20 hover:shadow-brand/30"
          >
            {buttonText}
            <ArrowRight size={20} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
