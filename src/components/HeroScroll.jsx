import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Building2, Clock, Award } from "lucide-react";
import heroVideo from "../assets/Video_of_house_work_202606271842.mp4";

export default function HeroScroll() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleScrollCueClick = () => {
    const hero = document.querySelector("section");
    const nextSection = hero?.nextElementSibling;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-svh">
      <div className="relative h-full w-full overflow-hidden bg-dark flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            src={heroVideo}
          />
        </div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-dark/60 via-dark/40 to-dark pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(7,11,18,0.65)_100%)] pointer-events-none" />

        <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-[40rem] h-[40rem] rounded-full bg-brand/10 blur-[80px] animate-pulse-glow" />
          <div className="absolute top-1/2 -right-32 w-[32rem] h-[32rem] rounded-full bg-secondary/10 blur-[60px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            >
              BUILDING THE <br />
              <span className="text-gradient">FUTURE</span> TOGETHER
            </motion.h1>

            <motion.p
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm sm:text-base font-semibold tracking-wider uppercase text-brand mb-8 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            >
              Premium Steel & Infrastructure Contractor
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-4"
            >
              <Link
                to="/sectors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand hover:bg-brand-dark text-dark font-bold rounded-full transition-all hover:gap-4 hover:shadow-lg hover:shadow-brand/20"
              >
                Our Services
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white hover:bg-white/5 rounded-full transition-colors"
              >
                <Play size={18} className="fill-brand text-brand" />
                Partner With Us
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <button
            onClick={handleScrollCueClick}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <span className="text-[10px] text-gray uppercase tracking-widest group-hover:text-brand transition-colors">
              Explore More
            </span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-brand/40 transition-colors">
              <motion.div
                className="w-1 h-2 rounded-full bg-brand"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </button>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/5 bg-dark/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { icon: Shield, label: "Zero-Incident Culture" },
                { icon: Building2, label: "BIM & Smart Models" },
                { icon: Clock, label: "On-Time Delivery" },
                { icon: Award, label: "Award-Winning Quality" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-gray text-xs sm:text-sm">
                  <Icon size={16} className="text-brand" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
