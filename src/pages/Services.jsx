import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Settings,
  Layers,
  Wrench,
  Activity,
  Hammer,
  Droplets,
  Building2,
  Factory,
  Warehouse,
  Truck,
  Cog,
  PenTool,
  HardHat,
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { services, images } from "../data/siteData";

const iconMap = {
  Settings,
  Layers,
  Wrench,
  Activity,
  Hammer,
  Droplets,
  Building2,
  Factory,
  Warehouse,
  Truck,
  Cog,
};

export default function Services() {
  return (
    <>
      <PageHeader
        tag="What We Do"
        title="Products & Services"
        description="Comprehensive engineering and construction solutions tailored to your project's unique demands."
        image={images.project1}
      />

      {/* Service Cards */}
      <section className="section-padding bg-dark bg-gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Core Services"
            title="Built For Every Challenge"
            description="From process equipment and piping to steel, civil, and prefabricated structures, we deliver end-to-end construction solutions."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const ServiceIcon = iconMap[service.icon] || Wrench;
              return (
                <ScrollReveal key={service.id} delay={index * 0.05}>
                  <div className="accent-card rounded-3xl overflow-hidden h-full group">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
                      <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-brand/10 backdrop-blur-sm flex items-center justify-center text-brand border border-white/10">
                        <ServiceIcon size={24} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray mb-6 leading-relaxed text-sm">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-gray">
                            <Check size={16} className="text-brand shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="section-padding bg-dark-2 relative overflow-hidden bg-glow-gold">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                Capabilities
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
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
                {services.map((service, index) => {
                  const ServiceIcon = iconMap[service.icon] || Wrench;
                  return (
                    <div
                      key={service.id}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-dark-3/50 border border-white/5 hover:border-brand/30 transition-colors"
                    >
                      <span className="text-brand text-xs font-bold mt-1 shrink-0">{String(index + 1).padStart(2, "0")}</span>
                      <ServiceIcon size={18} className="text-brand mt-1 shrink-0" />
                      <span className="text-gray text-sm">{service.title}</span>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Engineering & Manpower */}
      <section className="section-padding bg-dark bg-glow-cyan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="accent-card rounded-3xl p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                  <PenTool size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Engineering</h3>
                <p className="text-gray leading-relaxed">
                  BBC Construction engineers and architects assist clients from basic engineering
                  to detailed workshop drawings, and coordinate the work through on-site
                  consulting services.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="accent-card rounded-3xl p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                  <HardHat size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Manpower</h3>
                <p className="text-gray leading-relaxed">
                  We provide workers of various categories and levels who can be deployed to ongoing
                  or new projects, supported by a proven track record of efficient manpower supply.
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
