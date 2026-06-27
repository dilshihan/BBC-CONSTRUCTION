import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import { clients, images } from "../data/siteData";

export default function Clients() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.hero3}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              Our Partners
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Clients & Partners
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">
              We are proud to work alongside industry-leading developers, owners, and operators.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Client Logos */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Trusted By"
            title="Organizations We've Worked With"
            description="Ever since we commenced our business, we have partnered with many leading multinational and regional organizations."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {clients.map((client, index) => (
              <ScrollReveal key={client} delay={index * 0.05}>
                <div className="glass-card rounded-2xl p-8 h-28 flex items-center justify-center hover:bg-white/[0.05] transition-colors group">
                  <span className="text-xl md:text-2xl font-bold text-gray group-hover:text-white transition-colors tracking-tight">
                    {client}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="section-padding bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
                Why Partner With Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                A Relationship Built On Results
              </h2>
              <p className="text-gray text-lg leading-relaxed mb-6">
                We view every client engagement as a long-term partnership. Our commitment to
                transparency, safety, and quality has made us a preferred contractor for some of the
                most demanding projects in the industry.
              </p>
              <ul className="space-y-4">
                {[
                  "Transparent cost and schedule reporting",
                  "Dedicated project leadership from start to finish",
                  "Proven risk management and quality control",
                  "Sustainable and innovative building practices",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-light">
                    <span className="w-2 h-2 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="rounded-3xl overflow-hidden aspect-square">
                <img
                  src={images.team}
                  alt="BBC Construction partnership meeting"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      <CTASection />
    </>
  );
}
