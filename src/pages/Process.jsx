import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Box, HardHat, ClipboardCheck } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { processSteps, images } from "../data/siteData";

const iconMap = {
  Search,
  Box,
  HardHat,
  ClipboardCheck,
};

export default function Process() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <PageHeader
        tag="How We Execute"
        title="Our Building Lifecycle"
        description="We combine virtual construction technology with hard hat field excellence through four distinct phases."
        image={images.process}
      />

      {/* Timeline */}
      <section ref={containerRef} className="section-padding bg-dark relative overflow-hidden bg-gradient-mesh">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand/10 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            tag="Our Process"
            title="From Concept to Completion"
            description="A proven methodology that ensures predictable outcomes and exceptional quality."
          />

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 md:-translate-x-1/2">
              <motion.div
                style={{ height: lineHeight }}
                className="w-full bg-gradient-to-b from-brand to-brand-dark"
              />
            </div>

            <div className="space-y-16 md:space-y-24">
              {processSteps.map((step, index) => {
                const Icon = iconMap[Object.keys(iconMap)[index]];
                const isLeft = index % 2 === 0;

                return (
                  <ScrollReveal
                    key={step.phase}
                    direction={isLeft ? "left" : "right"}
                    delay={index * 0.1}
                  >
                    <div
                      className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                        isLeft ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Center Dot */}
                      <div className="absolute left-6 md:left-1/2 w-12 h-12 rounded-full bg-brand text-dark font-bold flex items-center justify-center md:-translate-x-1/2 z-10 border-4 border-dark shadow-lg shadow-brand/30">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      {/* Spacer for desktop */}
                      <div className="hidden md:block md:w-1/2" />

                      {/* Content Card */}
                      <div className="pl-20 md:pl-0 md:w-1/2">
                        <div
                          className={`accent-card rounded-3xl p-8 ${
                            isLeft ? "md:mr-12" : "md:ml-12"
                          }`}
                        >
                          <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-4">
                            <Icon size={24} />
                          </div>
                          <span className="text-brand text-sm font-semibold uppercase tracking-wider">
                            {step.phase}
                          </span>
                          <h3 className="text-2xl font-bold text-white mt-2 mb-4">{step.title}</h3>
                          <p className="text-gray leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Approach Cards */}
      <section className="section-padding bg-dark-2 bg-glow-cyan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Virtual First", desc: "We build digitally before breaking ground to catch issues early." },
              { title: "Safety Always", desc: "Daily audits and training maintain our zero-incident culture." },
              { title: "Transparent Communication", desc: "Regular reporting keeps stakeholders informed at every step." },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="accent-card rounded-3xl p-8 text-center h-full">
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
