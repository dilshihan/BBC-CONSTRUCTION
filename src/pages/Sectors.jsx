import { Building2, Road, Factory, Home } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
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
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.hero2}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              Sectors
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Industries We Serve
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">
              Deep expertise across the sectors that shape modern infrastructure and communities.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Sectors Detail */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="What We Build"
            title="Diverse Expertise Across Core Sectors"
            description="We have the ingenuity, technology, and skilled craftsmanship required to bring complex structures to life, no matter the scale."
          />

          <div className="space-y-24">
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
                  <ScrollReveal direction={isReversed ? "right" : "left"}>
                    <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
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

                  <ScrollReveal direction={isReversed ? "left" : "right"}>
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                      Sector {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                      {sector.title}
                    </h2>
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
