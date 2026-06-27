import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart, Lightbulb } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import Stats from "../components/Stats";
import CTASection from "../components/CTASection";
import { images, siteInfo } from "../data/siteData";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Integrity",
      description: "We operate with transparency and honesty in every client relationship and on every job site.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "We anticipate industry shifts and adopt technologies that build smarter, safer structures.",
    },
    {
      icon: Heart,
      title: "People First",
      description: "As an employee-owned firm, our people are invested in the success of every project.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "From BIM to prefabrication, we continuously seek better ways to deliver value.",
    },
  ];

  const team = [
    { name: "Michael Brennan", role: "CEO & Chairman", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
    { name: "Sarah Chen", role: "Chief Operating Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    { name: "David Okonkwo", role: "VP of Engineering", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
    { name: "Elena Rodriguez", role: "Director of Safety", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.about}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              About Us
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Building Trust Since Day One
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">{siteInfo.description}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src={images.team}
                  alt="BBC Construction leadership team"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Saudi Heritage. Engineering Excellence. Trusted Partnerships.
              </h2>
              <p className="text-gray text-lg leading-relaxed mb-6">
                BBC Construction is a Saudi commercial family business with over a decade of
                experience specializing in heavy steel structure manufacturing and contracting. Our
                organization is comprised of a highly professional team, driven by a strong commitment
                to delivering exceptional quality and superior service in all our operations.
              </p>
              <p className="text-gray leading-relaxed mb-6">
                From fabrication to final erection, we partner with industrial, commercial, and
                infrastructure clients who demand precision, reliability, and on-time delivery. Our
                deep industry knowledge and hands-on approach ensure that every structure we build
                meets the highest engineering standards.
              </p>
              <p className="text-gray leading-relaxed mb-8">
                As a family-owned business, we take pride in long-term relationships built on
                transparency, craftsmanship, and a shared commitment to the success of every
                project we undertake.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-dark font-bold rounded-full transition-colors"
              >
                Explore Our Services <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Company Goal */}
      <section className="section-padding bg-dark-2">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center border border-brand/20">
              <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mx-auto mb-6">
                <Target size={32} />
              </div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                Company Goal
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                Engineering Excellence That Creates Impact
              </h2>
              <p className="text-gray text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                To provide services driven by professional engineering excellence, and to remain
                dedicated to making a positive and impactful change for our clients and
                stakeholders.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Our Culture"
            title="Values That Define Us"
            description="Our culture is built on a foundation of principles that guide every decision we make."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <div className="glass-card rounded-3xl p-8 h-full hover:bg-white/[0.05] transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-6">
                    <value.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Leadership"
            title="Meet The Team"
            description="Experienced industry leaders guiding our employee-owned company toward continued excellence."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <ScrollReveal key={member.name} delay={index * 0.1}>
                <div className="group glass-card rounded-3xl overflow-hidden">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-brand text-sm">{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <Stats />

      {/* CTA */}
      <CTASection />
    </>
  );
}
