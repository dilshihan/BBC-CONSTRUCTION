import { Link } from "react-router-dom";
import { ArrowRight, Building2, Shield, Clock, Award } from "lucide-react";
import HeroScroll from "../components/HeroScroll";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import { sectors, images } from "../data/siteData";

export default function Home() {
  const features = [
    { icon: Shield, title: "Uncompromised Safety", desc: "Zero-incident culture embedded in every site." },
    { icon: Building2, title: "BIM & Smart Models", desc: "Virtual construction for optimized delivery." },
    { icon: Clock, title: "On-Time Delivery", desc: "Meticulous planning keeps projects on schedule." },
    { icon: Award, title: "Award-Winning Quality", desc: "Recognized excellence across all sectors." },
  ];

  return (
    <>
      {/* Scroll-driven Hero Section */}
      <HeroScroll />

      {/* Features Bar */}
      <section className="bg-dark-2 border-y border-white/5 relative overflow-hidden bg-gradient-radial">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0 group-hover:bg-brand/20 transition-colors">
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                    <p className="text-gray text-sm">{feature.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-dark relative overflow-hidden bg-gradient-mesh">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                  <img
                    src={images.about}
                    alt="BBC Construction team reviewing blueprints"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 glass-card rounded-2xl p-6 border-l-4 border-l-brand">
                  <span className="block text-4xl font-bold text-brand">15+</span>
                  <span className="text-gray text-sm">Years of Building Excellence</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                About BBC Construction
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                A Legacy of Quality, A Future of Innovation
              </h2>
              <p className="text-gray text-lg leading-relaxed mb-6">
                BBC Construction is a leading Saudi family-owned construction firm, trusted for over
                15 years to execute complex and historic builds across the Kingdom.
              </p>
              <p className="text-gray leading-relaxed mb-8">
                We manage buildings, civil infrastructure, and industrial power plants from design to
                completion. Our deep commitment to safety, preconstruction planning, and sustainable
                building methods sets us apart.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand/10 hover:bg-brand/20 text-brand border border-brand/20 rounded-full font-semibold transition-all hover:gap-4"
              >
                Learn More About Us <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Sectors Preview */}
      <section className="section-padding bg-dark-2 relative bg-glow-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="What We Build"
            title="Diverse Expertise Across Core Sectors"
            description="We have the ingenuity, technology, and skilled craftsmanship required to bring complex structures to life."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, index) => (
              <ScrollReveal key={sector.id} delay={index * 0.1}>
                <Link to="/sectors" className="group block h-full">
                  <div className="h-full accent-card rounded-3xl overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={sector.image}
                        alt={sector.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-2 via-dark-2/50 to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-gray text-sm line-clamp-3">{sector.description}</p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA */}
      <CTASection />
    </>
  );
}
