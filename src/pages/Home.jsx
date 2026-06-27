import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Building2, Shield, Clock, Award } from "lucide-react";
import Hero3D from "../components/Hero3D";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import { sectors, images, siteInfo } from "../data/siteData";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [images.hero1, images.hero2, images.hero3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const features = [
    { icon: Shield, title: "Uncompromised Safety", desc: "Zero-incident culture embedded in every site." },
    { icon: Building2, title: "BIM & Smart Models", desc: "Virtual construction for optimized delivery." },
    { icon: Clock, title: "On-Time Delivery", desc: "Meticulous planning keeps projects on schedule." },
    { icon: Award, title: "Award-Winning Quality", desc: "Recognized excellence across all sectors." },
  ];

  return (
    <>
      {/* Hero Section with 3D + Scroll Animation */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Slider */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0 z-0"
        >
          {heroImages.map((img, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === currentSlide ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `linear-gradient(rgba(11, 15, 20, 0.7), rgba(11, 15, 20, 0.9)), url('${img}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </motion.div>

        {/* 3D Overlay */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <Hero3D />
        </div>

        {/* Hero Content */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand border border-brand/20 mb-6">
              Premium Employee-Owned Contractor
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05] tracking-tight"
          >
            BUILDING THE <br />
            <span className="text-gradient">FUTURE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {siteInfo.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/sectors"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand hover:bg-brand-dark text-dark font-bold rounded-full transition-all hover:gap-4"
            >
              Our Services
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white hover:bg-white/5 rounded-full transition-colors"
            >
              Partner With Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray"
        >
          <span className="text-xs uppercase tracking-widest">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Bar */}
      <section className="bg-dark-2 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0">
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
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 glass-card rounded-2xl p-6">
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
                BBC Construction is a leading, 100% employee-owned construction firm, trusted for over
                15 years to execute complex and historic builds across the country.
              </p>
              <p className="text-gray leading-relaxed mb-8">
                We manage buildings, civil infrastructure, and industrial power plants from design to
                completion. Our deep commitment to safety, preconstruction planning, and sustainable
                building methods sets us apart.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-brand hover:text-brand-dark font-semibold transition-colors"
              >
                Learn More About Us <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Sectors Preview */}
      <section className="section-padding bg-dark-2">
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
                  <div className="h-full glass-card rounded-3xl overflow-hidden hover:bg-white/[0.05] transition-colors">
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
