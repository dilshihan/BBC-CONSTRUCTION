import { useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { projects, images } from "../data/siteData";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader
        tag="Portfolio"
        title="Featured Projects"
        description="A selection of landmark builds that showcase our engineering excellence and commitment to delivery."
        image={images.project2}
      />

      {/* Projects Grid */}
      <section className="section-padding bg-dark bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    filter === category
                      ? "bg-brand text-dark shadow-lg shadow-brand/20"
                      : "bg-white/5 text-gray hover:bg-white/10 hover:text-white border border-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ScrollReveal delay={index * 0.05}>
                    <div className="group accent-card rounded-3xl overflow-hidden h-full">
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-brand/10 backdrop-blur-md border border-brand/30 flex items-center justify-center text-brand opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUpRight size={20} />
                        </div>
                        <div className="absolute bottom-4 left-4">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand/20 text-brand border border-brand/20">
                            {project.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-gray text-sm mb-3">
                          <MapPin size={16} className="text-brand" />
                          {project.location}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray text-sm leading-relaxed">{project.description}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
