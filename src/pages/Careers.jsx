import { ArrowRight, MapPin, Clock, Briefcase, Users, Heart, TrendingUp } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { jobs, images } from "../data/siteData";

export default function Careers() {
  const benefits = [
    { icon: Users, title: "Employee Ownership", desc: "Share in the success you help create every day." },
    { icon: Heart, title: "Health & Wellness", desc: "Comprehensive medical, dental, and mental health benefits." },
    { icon: TrendingUp, title: "Growth Path", desc: "Continuous training, certifications, and career development." },
    { icon: Clock, title: "Work-Life Balance", desc: "Flexible schedules and paid time off for recharge." },
  ];

  return (
    <>
      <PageHeader
        tag="Careers"
        title="Build Your Future With Us"
        description="Join a family-owned team where your work shapes skylines, communities, and careers."
        image={images.careers}
      />

      {/* Benefits */}
      <section className="section-padding bg-dark bg-gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Why Join Us"
            title="More Than A Paycheck"
            description="We invest in our people because they are the foundation of every successful project."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={benefit.title} delay={index * 0.1}>
                <div className="accent-card rounded-3xl p-8 text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mx-auto mb-5">
                    <benefit.icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section-padding bg-dark-2 bg-glow-cyan">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Open Positions"
            title="Current Opportunities"
            description="Explore roles across project management, engineering, safety, and field operations."
          />

          <div className="space-y-4">
            {jobs.map((job, index) => (
              <ScrollReveal key={job.title} delay={index * 0.1}>
                <div className="accent-card rounded-2xl p-6 md:p-8 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-gray mb-3">{job.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray">
                        <span className="flex items-center gap-1">
                          <MapPin size={16} className="text-brand" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={16} className="text-brand" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-dark font-semibold rounded-full transition-colors shrink-0">
                      Apply Now <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 text-center p-8 accent-card rounded-3xl">
              <Briefcase className="w-12 h-12 text-brand mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Don't see the right role?</h3>
              <p className="text-gray mb-6">
                We're always looking for talented builders, engineers, and professionals.
              </p>
              <button className="px-6 py-3 border border-white/20 text-white hover:bg-white/5 rounded-full transition-colors">
                Submit General Application
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready To Build With The Best?"
        description="Join a team that values safety, innovation, and ownership."
        buttonText="View All Careers"
      />
    </>
  );
}
