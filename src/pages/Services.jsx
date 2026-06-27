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
            description="From process equipment and piping to steel, civil, and prefabricated structures, we deliver end-to-end construction solutions."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const ServiceIcon = iconMap[service.icon] || Wrench;
              return (
                <ScrollReveal key={service.id} delay={index * 0.05}>
                  <div className="glass-card rounded-3xl overflow-hidden h-full hover:bg-white/[0.05] transition-colors group">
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
                {services.map((service) => {
                  const ServiceIcon = iconMap[service.icon] || Wrench;
                  return (
                    <div
                      key={service.id}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-dark-3/50 border border-white/5"
                    >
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
                  BBC Construction engineers and architects assist clients from basic engineering
                  to detailed workshop drawings, and coordinate the work through on-site
                  consulting services.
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
