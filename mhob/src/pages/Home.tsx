import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Compass, Share2, PenTool, ChevronDown, Star } from "lucide-react";
import { getServices, getContent } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [services, setServices] = useState<any[]>([]);
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [servicesData, contentData] = await Promise.all([
          getServices(),
          getContent(),
        ]);
        setServices(
          servicesData.filter((s: any) => s.status === "Active").slice(0, 3),
        );
        setContent(contentData);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load home data:", err);
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const brands = content?.ecosystem?.brands || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-bg.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F2F2A]/80 via-[#0F2F2A]/60 to-[#1A4A40]/70" />
        <div className="relative z-10 text-center max-w-[800px] px-6 animate-fade-in-up">
          <p className="text-[#C8A96A] text-xs font-medium tracking-[3px] uppercase mb-6 font-body">
            Digital Marketing & Brand Strategy
          </p>
          <h1 className="font-display text-5xl md:text-[64px] font-normal text-white leading-[1.1] mb-6">
            Elevate Your Brand with Strategic Digital Solutions
          </h1>
          <p className="text-white/70 text-lg max-w-[560px] mx-auto mb-10 font-body leading-relaxed">
            We help visionary founders and businesses build magnetic brands
            through strategic marketing, compelling content, and data-driven
            growth systems.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
            >
              Start Your Journey
            </Link>
            <Link
              to="/portfolio"
              className="px-6 py-3 border-[1.5px] border-white text-white text-sm font-medium rounded-[10px] hover:bg-white hover:text-[#0F2F2A] transition-colors"
            >
              View Our Work
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <ChevronDown className="text-[#C8A96A]" size={28} />
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#C8A96A] text-xs font-medium tracking-[3px] uppercase mb-4 font-body">
              What We Do
            </p>
            <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">
              Services Designed for Impact
            </h2>
            <p className="text-[#1A1A1A]/70 max-w-[600px] mx-auto font-body">
              From brand strategy to content creation, we provide end-to-end
              solutions that drive measurable results.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[250px] w-full" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service) => {
                const iconMap: Record<string, React.ComponentType<any>> = {
                  Compass,
                  Share2,
                  PenTool,
                };
                const IconComp = iconMap[service.icon] || Compass;
                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                  >
                    <IconComp
                      size={40}
                      color="#C8A96A"
                      className="mx-auto mb-4"
                    />
                    <h3 className="font-display text-xl text-[#1A1A1A] mb-3">
                      {service.name}
                    </h3>
                    <p className="text-[#1A1A1A]/70 text-sm font-body mb-6">
                      {service.description}
                    </p>
                    <Link
                      to="/services"
                      className="text-[#C8A96A] text-sm font-medium hover:underline"
                    >
                      Learn More →
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Ecosystem */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#C8A96A] text-xs font-medium tracking-[3px] uppercase mb-4 font-body">
              Our Ecosystem
            </p>
            <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">
              A Family of Brands
            </h2>
            <p className="text-[#1A1A1A]/70 max-w-[600px] mx-auto font-body">
              Connected brands delivering exceptional value across digital
              marketing, creative, education, and content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {brands.map((brand: any, i: number) => (
              <div
                key={i}
                className="bg-[#F5F1E8] rounded-2xl p-8 hover:shadow-md transition-shadow"
              >
                <h3 className="font-display text-2xl text-[#0F2F2A] mb-2">
                  {brand.name}
                </h3>
                <p className="text-[#A6788C] text-sm italic font-body mb-4">
                  {brand.tagline}
                </p>
                <p className="text-[#1A1A1A]/70 text-base font-body">
                  {brand.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {content?.homepage?.showTestimonials && content?.homepage?.testimonials?.length > 0 && (
        <section className="py-24 bg-[#0F2F2A]">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-16">
              <Star
                fill="#C8A96A"
                color="#C8A96A"
                size={28}
                className="mx-auto mb-4"
              />
              <h2 className="font-display text-4xl text-white mb-4">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.homepage.testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10"
                >
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((j) => (
                      <Star key={j} size={18} fill="#C8A96A" color="#C8A96A" />
                    ))}
                  </div>
                  <p className="text-white/80 text-base font-body mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-[#C8A96A] text-xs font-body">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#C8A96A] to-[#D4B87A]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-[#0F2F2A] mb-6">
            Ready to Transform Your Brand?
          </h2>
          <p className="text-[#0F2F2A]/80 text-lg mb-8 font-body">
            Let's explore how we can help you achieve remarkable growth.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-[#0F2F2A] text-white text-base font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
