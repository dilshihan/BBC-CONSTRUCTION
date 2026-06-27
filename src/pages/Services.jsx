import { Link } from "react-router-dom";
import { ArrowRight, Check, Wrench, Building, Factory, HardHat, Ruler, Truck, PenTool } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";
import { services, images } from "../data/siteData";

export default function Services() {
  const serviceCards = [
    {
      icon: Building,
      title: "General Contracting",
      description: "End-to-end project delivery for commercial, industrial, and residential developments.",
      features: ["Project management", "Schedule control", "Cost management", "Quality assurance"],
    },
    {
      icon: Factory,
      title: "Industrial Construction",
      description: "Specialized construction for manufacturing plants, energy facilities, and process industries.",
      features: ["Process plants", "Steel fabrication", "Pipe systems", "Commissioning"],
    },
    {
      icon: Ruler,
      title: "Design-Build",
      description: "Integrated design and construction services that streamline delivery and reduce risk.",
      features: ["Concept design", "Value engineering", "BIM integration", "Single-source accountability"],
    },
    {
      icon: HardHat,
      title: "Construction Management",
      description: "Expert oversight to ensure your project is delivered safely, on time, and on budget.",
      features: ["Contractor coordination", "Safety management", "Progress reporting", "Risk mitigation"],
    },
    {
      icon: Truck,
      title: "Equipment Rental",
      description: "Reliable heavy equipment and excavator rentals with installation and maintenance support.",
      features: ["Excavators", "Cranes", "Heavy machinery", "Maintenance crews"],
    },
    {
      icon: PenTool,
      title: "Engineering Services",
      description: "From basic engineering to detailed shop drawings and field advisory services.",
      features: ["Structural design", "MEP coordination", "Shop drawings", "Field advisory"],
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.project1}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              What We Do
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Products & Services
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">
              Comprehensive engineering and construction solutions tailored to your project's unique demands.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Core Services"
            title="Built For Every Challenge"
            description="From initial planning to final handover, our services cover the full construction lifecycle."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <div className="glass-card rounded-3xl p-8 h-full hover:bg-white/[0.05] transition-colors group">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-dark transition-colors">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray">
                        <Check size={16} className="text-brand shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service List */}
      <section className="section-padding bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                Capabilities
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Everything Under One Roof
              </h2>
              <p className="text-gray text-lg leading-relaxed mb-8">
                Our diverse capabilities allow us to self-perform critical work and maintain strict
                quality control across every phase of construction.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-dark font-bold rounded-full transition-colors"
              >
                Discuss Your Project <ArrowRight size={18} />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-dark-3/50 border border-white/5"
                  >
                    <Wrench size={18} className="text-brand mt-1 shrink-0" />
                    <span className="text-gray text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Engineering & Manpower */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="glass-card rounded-3xl p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                  <PenTool size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Engineering</h3>
                <p className="text-gray leading-relaxed">
                  BBC Construction engineers and architects assist customers from basic engineering
                  through detailed shop drawings, ensuring proper coordination between all work
                  activities through field advisory services.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="glass-card rounded-3xl p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                  <HardHat size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Manpower</h3>
                <p className="text-gray leading-relaxed">
                  Workers across different categories and skill levels are ready to integrate into
                  running projects or start new ones. Our effective and efficient manpower supply
                  has supported major projects nationwide.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
