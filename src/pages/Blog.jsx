import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import SectionHeader from "../components/SectionHeader";
import PageHeader from "../components/PageHeader";
import CTASection from "../components/CTASection";
import { blogPosts, images } from "../data/siteData";

export default function Blog() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <>
      <PageHeader
        tag="Insights"
        title="Engineering Insights"
        description="Trends, case studies, and expert perspectives from the world of construction."
        image={images.blog1}
      />

      {/* Featured Post */}
      <section className="section-padding bg-dark relative overflow-hidden bg-gradient-mesh">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-brand/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <Link to="#" className="group block">
              <div className="accent-card rounded-3xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-brand/10 text-brand border border-brand/20">
                        <Tag size={12} />
                        {featuredPost.category}
                      </span>
                      <span className="flex items-center gap-1 text-gray text-sm">
                        <Calendar size={14} />
                        {featuredPost.date}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-brand transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray text-lg leading-relaxed mb-6">{featuredPost.excerpt}</p>
                    <span className="inline-flex items-center gap-2 text-brand font-semibold">
                      Read Article <ArrowRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* More Posts */}
      <section className="section-padding bg-dark-2 bg-glow-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Latest Articles"
            title="More From Our Team"
            description="Stay informed with the latest developments in construction technology and sustainability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherPosts.map((post, index) => (
              <ScrollReveal key={post.id} delay={index * 0.1}>
                <Link to="#" className="group block h-full">
                  <div className="accent-card rounded-3xl overflow-hidden h-full">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand/10 text-brand border border-brand/20">
                          {post.category}
                        </span>
                        <span className="text-gray text-sm">{post.date}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray text-sm leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want To Stay Updated?"
        description="Subscribe to our quarterly insights for engineering updates and case studies."
        buttonText="Subscribe Now"
      />
    </>
  );
}
