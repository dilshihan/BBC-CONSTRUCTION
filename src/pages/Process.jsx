import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Box, HardHat, ClipboardCheck } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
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
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.process}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              How We Execute
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Our Building Lifecycle
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">
              We combine virtual construction technology with hard hat field excellence through four distinct phases.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section ref={containerRef} className="section-padding bg-dark relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                className="w-full bg-brand"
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
                      <div className="absolute left-6 md:left-1/2 w-12 h-12 rounded-full bg-brand text-dark font-bold flex items-center justify-center md:-translate-x-1/2 z-10 border-4 border-dark shadow-lg shadow-brand/20">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      {/* Spacer for desktop */}
                      <div className="hidden md:block md:w-1/2" />

                      {/* Content Card */}
                      <div className="pl-20 md:pl-0 md:w-1/2">
                        <div
                          className={`glass-card rounded-3xl p-8 ${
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
      <section className="section-padding bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Virtual First", desc: "We build digitally before breaking ground to catch issues early." },
              { title: "Safety Always", desc: "Daily audits and training maintain our zero-incident culture." },
              { title: "Transparent Communication", desc: "Regular reporting keeps stakeholders informed at every step." },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="glass-card rounded-3xl p-8 text-center h-full">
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
