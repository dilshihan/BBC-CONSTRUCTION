import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data/siteData";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-dark-3">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-brand/10 text-brand mb-4">
              Client Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Trusted By Visionary Developers
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative accent-card rounded-3xl p-8 md:p-12">
          <Quote className="absolute top-8 left-8 w-12 h-12 text-brand/20" />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 text-center"
            >
              <p className="text-lg md:text-xl text-light leading-relaxed mb-8">
                "{testimonials[index].text}"
              </p>
              <footer>
                <cite className="not-italic">
                  <span className="block text-white font-semibold text-lg">
                    {testimonials[index].author}
                  </span>
                  <span className="text-gray text-sm">{testimonials[index].title}</span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-white/5 hover:bg-brand/20 text-gray hover:text-brand transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === index ? "bg-brand" : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full bg-white/5 hover:bg-brand/20 text-gray hover:text-brand transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
