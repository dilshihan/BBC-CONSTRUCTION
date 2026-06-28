import { Building2, Road, Factory, Home } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { sectors, images } from "../data/siteData";

const iconMap = {
  Building2,
  Road,
  Factory,
  Home,
};

export default function Sectors() {
  return (
    <>
      <PageHeader
        tag="Sectors"
        title="Industries We Serve"
        description="Deep expertise across the sectors that shape modern infrastructure and communities."
        image={images.hero2}
      />

      {/* Sectors Detail */}
      <section className="section-padding bg-dark relative overflow-hidden bg-gradient-mesh">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-brand/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            tag="What We Build"
            title="Diverse Expertise Across Core Sectors"
            description="We have the ingenuity, technology, and skilled craftsmanship required to bring complex structures to life, no matter the scale."
          />

          <div className="space-y-24 lg:space-y-32">
            {sectors.map((sector, index) => {
              const Icon = iconMap[sector.icon];
              const isReversed = index % 2 === 1;

              return (
                <div
                  key={sector.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <ScrollReveal direction={isReversed ? "right" : "left"} className={isReversed ? "lg:order-2" : ""}>
                    <div className={`relative rounded-3xl overflow-hidden aspect-[4/3] img-zoom shadow-2xl ${isReversed ? 'shadow-secondary/10' : 'shadow-brand/10'}`}>
                      <img
                        src={sector.image}
                        alt={sector.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                      <div className="absolute bottom-6 left-6 w-14 h-14 rounded-2xl bg-brand/10 backdrop-blur-md border border-brand/30 flex items-center justify-center text-brand">
                        <Icon size={28} />
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction={isReversed ? "left" : "right"} className={isReversed ? "lg:order-1" : ""}>
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                      Sector {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
                      {sector.title}
                    </h2>
                    <div className="w-16 h-1 bg-brand/50 rounded-full mb-6" />
                    <p className="text-gray text-lg leading-relaxed mb-8">{sector.description}</p>
                    <ul className="space-y-3">
                      {sector.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-light">
                          <span className="w-2 h-2 rounded-full bg-brand" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
