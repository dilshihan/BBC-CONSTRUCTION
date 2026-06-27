import { Mail, Phone, MapPin, Clock, Globe, Send, Camera } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import ContactForm from "../components/ContactForm";
import { siteInfo, images } from "../data/siteData";

export default function Contact() {
  const offices = [
    {
      name: "Headquarters Office",
      address: "Al Mahjar Street, P.O. Box: 7700, Jeddah, Saudi Arabia",
      phone: "012 2855811",
    },
    {
      name: "West Coast Regional Desk",
      address: "500 Ironworks Way, Suite 10, San Francisco, CA 94107",
      phone: "+1 (415) 555-0245",
    },
    {
      name: "Gulf Operations Office",
      address: "Al Khobar Tower, King Fahd Road, Eastern Province, KSA",
      phone: "+966 13 555 0190",
    },
  ];

  const contactInfo = [
    { icon: Mail, label: "Email", value: siteInfo.email },
    { icon: Phone, label: "Phone", value: siteInfo.phone },
    { icon: Phone, label: "Mobile", value: siteInfo.mobile },
    { icon: Clock, label: "Business Hours", value: "Mon - Fri: 8:00 AM - 6:00 PM" },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.8), rgba(11, 15, 20, 0.95)), url('${images.hero1}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              Partner With Us
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Let's Build Together
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray text-lg max-w-2xl mx-auto">
              Ready to discuss your project? Our team provides complimentary estimates and feasibility consulting.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                  Get In Touch
                </h2>
                <p className="text-gray text-lg leading-relaxed mb-8">
                  Fill out the form and our engineering desk will respond within 24 hours. For
                  urgent inquiries, please call us directly.
                </p>

                <div className="space-y-5 mb-10">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0">
                        <item.icon size={22} />
                      </div>
                      <div>
                        <span className="block text-gray text-sm mb-1">{item.label}</span>
                        <span className="text-white font-medium">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {[Globe, Send, Camera].map((Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-11 h-11 rounded-full bg-white/5 hover:bg-brand/20 text-gray hover:text-brand flex items-center justify-center transition-colors"
                      >
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="section-padding bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Our Offices"
            title="Wherever You Build, We Are There"
            description="Regional offices positioned to support projects across North America and the Middle East."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <ScrollReveal key={office.name} delay={index * 0.1}>
                <div className="glass-card rounded-3xl p-8 h-full hover:bg-white/[0.05] transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-5">
                    <MapPin size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{office.name}</h3>
                  <p className="text-gray mb-3 leading-relaxed">{office.address}</p>
                  <p className="text-brand font-medium">{office.phone}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
